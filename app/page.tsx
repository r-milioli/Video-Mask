import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Icon } from '@/components/icons/Icon';
import { Video, Shield, Link2, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex justify-center">
            <Icon icon={Video} size={64} />
          </div>
          <h1 className="text-5xl font-bold tracking-tight">
            Mascare e Gerencie Seus Vídeos
          </h1>
          <p className="text-xl text-muted-foreground">
            Crie links mascarados para vídeos de qualquer origem. YouTube, Vimeo ou links diretos.
            Tudo em um só lugar.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/register">Começar Agora</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/login">Fazer Login</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Recursos</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader>
              <Icon icon={Shield} size={32} />
              <CardTitle>Mascaramento</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Oculte a origem real do vídeo com links mascarados únicos
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Icon icon={Link2} size={32} />
              <CardTitle>Múltiplas Fontes</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Suporte para YouTube, Vimeo e links diretos de vídeo
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Icon icon={Zap} size={32} />
              <CardTitle>Rápido e Fácil</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Crie links mascarados em segundos com nossa interface simples
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Icon icon={Video} size={32} />
              <CardTitle>Player Customizado</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Player unificado que funciona com qualquer tipo de vídeo
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
