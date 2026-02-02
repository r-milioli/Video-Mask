import { NextRequest } from 'next/server';
import { auth } from '@/lib/auth';
import { db, videos, videoStats } from '@/db';
import { eq, desc } from 'drizzle-orm';
import { videoCreateSchema } from '@/lib/validators';
import { prepareVideoData } from '@/lib/video-utils';
import { successResponse, errorResponse, unauthorizedResponse } from '@/lib/api-utils';

export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user) {
      return unauthorizedResponse();
    }

    const videosList = await db
      .select({
        id: videos.id,
        userId: videos.userId,
        originalUrl: videos.originalUrl,
        maskedId: videos.maskedId,
        title: videos.title,
        videoType: videos.videoType,
        createdAt: videos.createdAt,
        updatedAt: videos.updatedAt,
        statsId: videoStats.id,
        statsVideoId: videoStats.videoId,
        statsViews: videoStats.views,
        statsLastViewedAt: videoStats.lastViewedAt,
      })
      .from(videos)
      .leftJoin(videoStats, eq(videos.id, videoStats.videoId))
      .where(eq(videos.userId, session.user.id))
      .orderBy(desc(videos.createdAt));

    // Formatar resultado para incluir stats como objeto ou null
    const formattedVideos = videosList.map((v) => ({
      id: v.id,
      userId: v.userId,
      originalUrl: v.originalUrl,
      maskedId: v.maskedId,
      title: v.title,
      videoType: v.videoType,
      createdAt: v.createdAt,
      updatedAt: v.updatedAt,
      stats: v.statsId
        ? {
            id: v.statsId,
            videoId: v.statsVideoId,
            views: v.statsViews,
            lastViewedAt: v.statsLastViewedAt,
          }
        : null,
    }));

    return successResponse(formattedVideos);
  } catch (error) {
    console.error('Error fetching videos:', error);
    return errorResponse('Erro ao buscar vídeos', 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user) {
      return unauthorizedResponse();
    }

    const body = await request.json();
    const validatedData = videoCreateSchema.parse(body);

    const videoData = prepareVideoData(
      validatedData.originalUrl,
      validatedData.title
    );

    const [video] = await db
      .insert(videos)
      .values({
        userId: session.user.id,
        originalUrl: validatedData.originalUrl,
        maskedId: videoData.maskedId,
        title: videoData.title,
        videoType: videoData.videoType,
      })
      .returning();

    // Buscar stats (será null se não existir)
    const [stats] = await db
      .select()
      .from(videoStats)
      .where(eq(videoStats.videoId, video.id))
      .limit(1);

    return successResponse({ ...video, stats: stats || null }, 201);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return errorResponse('Dados inválidos', 400, error.flatten().fieldErrors);
    }
    console.error('Error creating video:', error);
    return errorResponse('Erro ao criar vídeo', 500);
  }
}
