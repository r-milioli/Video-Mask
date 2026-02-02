'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { VideoPlayer } from '@/components/players/VideoPlayer';
import { Icon } from '@/components/icons/Icon';
import { Video, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface VideoFormProps {
  onSubmit: (originalUrl: string, title?: string) => Promise<void>;
  onSuccess?: () => void;
}

export function VideoForm({ onSubmit, onSuccess }: VideoFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    originalUrl: '',
    title: '',
  });
  const [showPreview, setShowPreview] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await onSubmit(formData.originalUrl, formData.title || undefined);
      toast({
        title: 'Vídeo criado com sucesso!',
        description: 'O link mascarado foi gerado',
      });
      setFormData({ originalUrl: '', title: '' });
      setShowPreview(false);
      onSuccess?.();
    } catch (error: any) {
      toast({
        title: 'Erro ao criar vídeo',
        description: error.message || 'Ocorreu um erro',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const isValidUrl = formData.originalUrl.length > 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon icon={Video} size={24} />
          Adicionar Novo Vídeo
        </CardTitle>
        <CardDescription>
          Cole a URL do vídeo (YouTube, Vimeo ou link direto) para gerar um link mascarado
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="originalUrl">URL do Vídeo *</Label>
            <Input
              id="originalUrl"
              type="url"
              placeholder="https://www.youtube.com/watch?v=..."
              value={formData.originalUrl}
              onChange={(e) => {
                setFormData({ ...formData, originalUrl: e.target.value });
                setShowPreview(false);
              }}
              required
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Título (opcional)</Label>
            <Input
              id="title"
              type="text"
              placeholder="Nome do vídeo"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              disabled={isLoading}
            />
          </div>

          {isValidUrl && (
            <div className="space-y-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowPreview(!showPreview)}
                className="w-full"
              >
                {showPreview ? 'Ocultar' : 'Mostrar'} Preview
              </Button>
              {showPreview && (
                <div className="rounded-lg border p-4">
                  <VideoPlayer videoUrl={formData.originalUrl} />
                </div>
              )}
            </div>
          )}

          <Button type="submit" className="w-full" disabled={isLoading || !isValidUrl}>
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Criando...
              </>
            ) : (
              <>
                <Icon icon={Video} size={20} />
                Criar Link Mascarado
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
