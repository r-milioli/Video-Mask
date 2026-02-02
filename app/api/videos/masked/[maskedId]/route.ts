import { NextRequest } from 'next/server';
import { db, videos, videoStats } from '@/db';
import { eq } from 'drizzle-orm';
import { successResponse, errorResponse, notFoundResponse } from '@/lib/api-utils';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ maskedId: string }> }
) {
  try {
    const { maskedId } = await params;

    const [video] = await db
      .select()
      .from(videos)
      .where(eq(videos.maskedId, maskedId))
      .limit(1);

    if (!video) {
      return notFoundResponse('Vídeo não encontrado');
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

    return successResponse({ ...video, stats: stats || null });
  } catch (error) {
    console.error('Error fetching video by maskedId:', error);
    return errorResponse('Erro ao buscar vídeo', 500);
  }
}
