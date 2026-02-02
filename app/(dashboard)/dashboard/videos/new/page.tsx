'use client';

import { VideoForm } from '@/components/dashboard/VideoForm';
import { useVideos } from '@/hooks/useVideos';
import { useRouter } from 'next/navigation';

export default function NewVideoPage() {
  const router = useRouter();
  const { createVideo } = useVideos();

  const handleSuccess = () => {
    router.push('/dashboard');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Adicionar Novo Vídeo</h1>
        <p className="text-muted-foreground mt-1">
          Crie um link mascarado para seu vídeo
        </p>
      </div>

      <VideoForm onSubmit={createVideo} onSuccess={handleSuccess} />
    </div>
  );
}
