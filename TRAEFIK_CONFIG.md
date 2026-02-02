# 🔧 Configuração Traefik - Docker Swarm

## ✅ Labels Verificados e Corrigidos

Os labels do Traefik na sua stack estão **corretos**. Aqui está a análise:

### Labels Atuais (Corretos)

```yaml
labels:
  - "traefik.enable=true"  # ✅ Habilita o Traefik para este serviço
  - "traefik.http.routers.streaming-app.rule=Host(`streaming.iacas.top`)"  # ✅ Regra de roteamento
  - "traefik.http.routers.streaming-app.entrypoints=websecure"  # ✅ Usa HTTPS
  - "traefik.http.routers.streaming-app.tls.certresolver=letsencryptresolver"  # ✅ Certificado SSL
  - "traefik.http.services.streaming-app.loadbalancer.server.port=3000"  # ✅ Porta do serviço
  - "traefik.docker.network=network_public"  # ✅ Rede do Traefik
```

### Melhorias Sugeridas (Opcional)

Adicionei labels opcionais para melhorar a configuração:

```yaml
# Middleware para headers (opcional)
- "traefik.http.routers.streaming-app.middlewares=streaming-app-headers"
- "traefik.http.middlewares.streaming-app-headers.headers.customrequestheaders.X-Forwarded-Proto=https"
```

## 🏥 Health Check

Criei a rota `/api/health` para o healthcheck funcionar corretamente.

O healthcheck está configurado para:
- URL: `http://localhost:3000/api/health`
- Intervalo: 30s
- Timeout: 10s
- Retries: 3
- Start period: 40s (tempo para inicializar)

## 📝 Arquivos Criados/Atualizados

1. ✅ `app/api/health/route.ts` - Rota de health check
2. ✅ `docker-compose.swarm.yml` - Stack Swarm com labels corrigidos
3. ✅ `Dockerfile` - Adicionado `wget` para healthcheck

## 🚀 Como Usar

### 1. Build e Push da Imagem

```bash
# Build da imagem
docker build -t automacaodebaixocusto/video-mask:0.0.1 .

# Push para o registry
docker push automacaodebaixocusto/video-mask:0.0.1
```

### 2. Deploy no Swarm

```bash
# Deploy do stack
docker stack deploy -c docker-compose.swarm.yml streaming

# Verificar status
docker service ls
docker service logs streaming_app
```

### 3. Verificar Health Check

```bash
# Verificar health do serviço
docker service ps streaming_app

# Testar health check manualmente
curl http://localhost:3000/api/health
```

## 🔍 Troubleshooting

### Se o healthcheck falhar:

1. Verifique se a rota `/api/health` está respondendo:
```bash
docker exec -it <container_id> wget -O- http://localhost:3000/api/health
```

2. Verifique os logs:
```bash
docker service logs streaming_app --tail 100
```

3. Verifique se o Traefik está detectando o serviço:
```bash
# Acesse o dashboard do Traefik (se configurado)
# Ou verifique os logs do Traefik
```

### Se o 404 persistir:

1. Verifique se o `NEXTAUTH_URL` está correto:
```yaml
NEXTAUTH_URL=https://streaming.iacas.top
```

2. Verifique se o Traefik está roteando corretamente:
- Acesse `https://streaming.iacas.top/api/health` no navegador
- Deve retornar: `{"status":"ok","timestamp":"..."}`

3. Verifique os logs do Traefik para erros de roteamento

## 📋 Checklist de Deploy

- [ ] Imagem buildada e enviada para o registry
- [ ] Rede `network_public` existe no Swarm
- [ ] Traefik está rodando e conectado à `network_public`
- [ ] Variáveis de ambiente configuradas corretamente
- [ ] `NEXTAUTH_SECRET` é um valor seguro e aleatório
- [ ] Banco de dados PostgreSQL está acessível
- [ ] Health check está funcionando (`/api/health`)
