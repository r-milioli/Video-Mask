import { VideoType } from '@/lib/video-detector';
import type { Video as DrizzleVideo, VideoStats as DrizzleVideoStats } from '@/db/schema';

export type Video = DrizzleVideo;
export type VideoStats = DrizzleVideoStats;

export interface CreateVideoInput {
  originalUrl: string;
  title?: string;
}

export interface VideoWithStats extends Video {
  stats?: VideoStats | null;
}
