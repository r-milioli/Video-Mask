'use client';

import { VideoTable } from '@/components/dashboard/VideoTable';
import { useVideos } from '@/hooks/useVideos';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/icons/Icon';
import { Plus, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { videos, isLoading, error, deleteVideo } = useVideos();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Meus Vídeos</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie seus vídeos e links mascarados
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/videos/new">
            <Icon icon={Plus} size={20} />
            Novo Vídeo
          </Link>
        </Button>
      </div>

      <VideoTable videos={videos} onDelete={deleteVideo} />
    </div>
  );
}
