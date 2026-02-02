import { db, videos, videoStats } from '@/db';
import { eq } from 'drizzle-orm';
import { VideoPlayer } from '@/components/players/VideoPlayer';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CopyButton } from '@/components/video/CopyButton';
import { generateMaskedLink } from '@/lib/video-utils';

interface VideoPageProps {
  params: Promise<{ videoId: string }>;
}

export default async function VideoPage({ params }: VideoPageProps) {
  const { videoId } = await params;

  const [video] = await db
    .select()
    .from(videos)
    .where(eq(videos.maskedId, videoId))
    .limit(1);

  if (!video) {
    notFound();
  }

  // Atualizar ou criar estatísticas
  const [existingStats] = await db
    .select()
    .from(videoStats)
    .where(eq(videoStats.videoId, video.id))
    .limit(1);

  if (existingStats) {
    await db
      .update(videoStats)
      .set({
        views: existingStats.views + 1,
        lastViewedAt: new Date(),
      })
      .where(eq(videoStats.videoId, video.id));
  } else {
    await db.insert(videoStats).values({
      videoId: video.id,
      views: 1,
      lastViewedAt: new Date(),
    });
  }

  // Buscar stats atualizadas
  const [stats] = await db
    .select()
    .from(videoStats)
    .where(eq(videoStats.videoId, video.id))
    .limit(1);

  const maskedLink = generateMaskedLink(video.maskedId);
  const embedCode = `<iframe src="${maskedLink}" width="560" height="315" frameborder="0" allowfullscreen></iframe>`;

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>{video.title || 'Vídeo'}</CardTitle>
            {video.title && (
              <CardDescription>
                Tipo: {video.videoType} • Visualizações: {stats?.views || 0}
              </CardDescription>
            )}
          </CardHeader>
          <CardContent>
            <VideoPlayer videoUrl={video.originalUrl} videoType={video.videoType as any} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Link Direto de Visualização</CardTitle>
            <CardDescription>
              Compartilhe este link para visualização direta do vídeo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  readOnly
                  value={maskedLink}
                  className="flex-1 p-2 bg-muted rounded-md font-mono text-sm border"
                />
                <CopyButton text={maskedLink} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Código de Embed (iframe)</CardTitle>
            <CardDescription>
              Use este código para incorporar o vídeo em outras páginas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <textarea
                readOnly
                value={embedCode}
                className="w-full h-24 p-2 bg-muted rounded-md font-mono text-sm"
              />
              <CopyButton text={embedCode} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
