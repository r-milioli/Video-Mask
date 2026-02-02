import { NextRequest } from 'next/server';
import { auth } from '@/lib/auth';
import { db, videos, videoStats } from '@/db';
import { eq } from 'drizzle-orm';
import { successResponse, errorResponse, unauthorizedResponse, notFoundResponse } from '@/lib/api-utils';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const [video] = await db
      .select()
      .from(videos)
      .where(eq(videos.id, id))
      .limit(1);

    if (!video) {
      return notFoundResponse('Vídeo não encontrado');
    }

    const [stats] = await db
      .select()
      .from(videoStats)
      .where(eq(videoStats.videoId, video.id))
      .limit(1);

    return successResponse({ ...video, stats: stats || null });
  } catch (error) {
    console.error('Error fetching video:', error);
    return errorResponse('Erro ao buscar vídeo', 500);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user) {
      return unauthorizedResponse();
    }

    const { id } = await params;

    const [video] = await db
      .select()
      .from(videos)
      .where(eq(videos.id, id))
      .limit(1);

    if (!video) {
      return notFoundResponse('Vídeo não encontrado');
    }

    if (video.userId !== session.user.id) {
      return unauthorizedResponse('Você não tem permissão para deletar este vídeo');
    }

    await db.delete(videos).where(eq(videos.id, id));

    return successResponse({ message: 'Vídeo deletado com sucesso' });
  } catch (error) {
    console.error('Error deleting video:', error);
    return errorResponse('Erro ao deletar vídeo', 500);
  }
}
