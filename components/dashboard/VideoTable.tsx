'use client';

import { Video } from '@/types/video';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/icons/Icon';
import { Copy, ExternalLink, Trash2, Eye } from 'lucide-react';
import { generateMaskedLink } from '@/lib/video-utils';
import { formatVideoDate } from '@/lib/video-utils';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

interface VideoTableProps {
  videos: Video[];
  onDelete: (id: string) => void;
}

export function VideoTable({ videos, onDelete }: VideoTableProps) {
  const { toast } = useToast();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Link copiado!',
      description: 'O link foi copiado para a área de transferência',
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja deletar este vídeo?')) return;

    setDeletingId(id);
    try {
      await onDelete(id);
      toast({
        title: 'Vídeo deletado',
        description: 'O vídeo foi removido com sucesso',
      });
    } catch (error: any) {
      toast({
        title: 'Erro',
        description: error.message || 'Erro ao deletar vídeo',
        variant: 'destructive',
      });
    } finally {
      setDeletingId(null);
    }
  };

  if (videos.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>Nenhum vídeo cadastrado ainda.</p>
        <p className="text-sm mt-2">Comece criando seu primeiro vídeo!</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                Título
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                Tipo
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                Link Mascarado
              </th>
              <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                Criado em
              </th>
              <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">
                Ações
              </th>
            </tr>
          </thead>
          <tbody>
            {videos.map((video) => {
              const maskedLink = generateMaskedLink(video.maskedId);
              return (
                <tr key={video.id} className="border-b transition-colors hover:bg-muted/50">
                  <td className="p-4 align-middle">
                    {video.title || <span className="text-muted-foreground">Sem título</span>}
                  </td>
                  <td className="p-4 align-middle">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary capitalize">
                      {video.videoType}
                    </span>
                  </td>
                  <td className="p-4 align-middle">
                    <div className="flex items-center gap-2">
                      <code className="text-xs bg-muted px-2 py-1 rounded">
                        {maskedLink}
                      </code>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => copyToClipboard(maskedLink)}
                      >
                        <Icon icon={Copy} size={14} />
                      </Button>
                    </div>
                  </td>
                  <td className="p-4 align-middle text-sm text-muted-foreground">
                    {formatVideoDate(video.createdAt)}
                  </td>
                  <td className="p-4 align-middle">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        asChild
                      >
                        <a href={maskedLink} target="_blank" rel="noopener noreferrer">
                          <Icon icon={Eye} size={16} />
                        </a>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copyToClipboard(maskedLink)}
                      >
                        <Icon icon={Copy} size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(video.id)}
                        disabled={deletingId === video.id}
                      >
                        <Icon icon={Trash2} size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
