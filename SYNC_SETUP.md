# Guia de Ativação da Sincronização Automática de Artigos

Este documento descreve como ativar a sincronização automática de artigos do Out of the Box para o seu website.

## Visão Geral

A sincronização automática foi implementada com as seguintes componentes:

- **Tabela de Artigos**: Armazena todos os artigos sincronizados com metadados (título, URL, fonte, data de publicação)
- **Tabela de Sync Jobs**: Rastreia o histórico de sincronizações
- **Handler de Sincronização**: Endpoint `/api/scheduled/sync-articles` que busca novos artigos
- **tRPC Router**: Procedimentos para listar artigos e gerenciar a sincronização
- **Página Artigos**: Interface dinâmica que carrega artigos da base de dados com filtro por fonte

## Pré-requisitos

1. **Deploy do Website**: O website deve estar publicado antes de ativar o cron job
2. **Base de Dados**: A tabela de artigos e sync_jobs deve estar criada (já está no schema)
3. **Variáveis de Ambiente**: Todas as variáveis necessárias devem estar configuradas

## Passos para Ativar

### Opção 1: Usar o CLI do Manus Heartbeat (Recomendado)

Após fazer deploy do website, execute no sandbox:

```bash
manus-heartbeat create \
  --name out-of-the-box-sync \
  --cron "0 0 9 * * *" \
  --path /api/scheduled/sync-articles \
  --description "Daily sync of articles from Out of the Box blog"
```

**Explicação do cron**:
- `0 0 9 * * *` = Todos os dias às 9:00 AM UTC
- Você pode ajustar o horário conforme necessário (formato: `sec min hour dom mon dow`)

Guarde o `task_uid` retornado para referência futura.

### Opção 2: Usar o Script de Setup

Se preferir, pode executar o script de setup:

```bash
cd /home/ubuntu/goncalo-nascimento-rodrigues
node server/scripts/setupSyncSchedule.mjs
```

**Nota**: Este script requer a variável de ambiente `OWNER_SESSION_TOKEN` para funcionar.

## Verificar o Status

Para listar todos os cron jobs:

```bash
manus-heartbeat list
```

Para ver o histórico de execuções:

```bash
manus-heartbeat logs --task-uid <task_uid>
```

Para ver logs detalhados com respostas:

```bash
manus-heartbeat logs --task-uid <task_uid> --with-body
```

## Gerenciar o Cron Job

### Pausar a Sincronização

```bash
manus-heartbeat update --task-uid <task_uid> --enable=false
```

### Retomar a Sincronização

```bash
manus-heartbeat update --task-uid <task_uid> --enable=true
```

### Alterar o Horário

```bash
manus-heartbeat update --task-uid <task_uid> --cron "0 0 12 * * *"
```

### Executar Manualmente (Teste)

Para testar a sincronização antes de ativar o cron job, você pode fazer uma chamada HTTP direta ao endpoint (requer autenticação como cron):

```bash
# Nota: Isto requer um token de sessão válido
curl -X POST https://seu-dominio.manus.space/api/scheduled/sync-articles \
  -H "Content-Type: application/json" \
  -H "Cookie: app_session_id=<seu_token>"
```

### Deletar o Cron Job

```bash
manus-heartbeat delete --task-uid <task_uid>
```

## Estrutura da Sincronização

### Como Funciona

1. **Trigger**: O cron job é acionado no horário especificado (9 AM UTC por padrão)
2. **Fetch**: O handler busca artigos do Out of the Box
3. **Upsert**: Novos artigos são inseridos; artigos existentes são atualizados
4. **Log**: O resultado é registado na tabela `sync_jobs`

### Fontes de Artigos

Atualmente, a sincronização suporta:
- **Out of the Box**: Blog principal (https://outofthebox.pt)

Você pode expandir para outras fontes editando `server/handlers/syncArticles.ts`.

## Solução de Problemas

### Nenhum artigo está sendo sincronizado

1. Verifique se o cron job está ativo: `manus-heartbeat list`
2. Verifique os logs: `manus-heartbeat logs --task-uid <task_uid> --with-body`
3. Verifique a conectividade com o Out of the Box
4. Verifique se a base de dados está acessível

### Erro: "Invalid session cookie"

Este erro ocorre quando o cron job não consegue autenticar. Verifique:
1. Se o website está publicado corretamente
2. Se o endpoint `/api/scheduled/sync-articles` está acessível
3. Se as variáveis de ambiente estão configuradas

### Erro: "Database connection failed"

Verifique:
1. Se a variável `DATABASE_URL` está configurada
2. Se a base de dados está acessível
3. Se as tabelas `articles` e `sync_jobs` foram criadas

## Monitoramento

Recomenda-se verificar regularmente:

1. **Frequência de Sincronização**: Verifique se o cron está sendo executado no horário esperado
   ```bash
   manus-heartbeat logs --task-uid <task_uid> --status failed
   ```

2. **Número de Artigos**: Verifique se novos artigos estão sendo adicionados
   - Acesse a página Artigos do seu website
   - Verifique se novos artigos aparecem após cada sincronização

3. **Erros**: Monitore os logs para qualquer erro
   ```bash
   manus-heartbeat logs --task-uid <task_uid> --with-body
   ```

Você pode também aceder ao dashboard de cron jobs na Management UI do Manus para ver o histórico completo de execuções.

## Próximos Passos

1. **Deploy**: Faça deploy do website usando o botão "Publish" na Management UI
2. **Ativar Cron Job**: Após o deployment, execute no sandbox:
   ```bash
   manus-heartbeat create \
     --name out-of-the-box-sync \
     --cron "0 0 9 * * *" \
     --path /api/scheduled/sync-articles \
     --description "Daily sync of articles from Out of the Box blog"
   ```
3. **Guardar Task UID**: Copie e guarde o `task_uid` retornado para referência futura
4. **Verificar**: Aguarde a próxima execução agendada (9 AM UTC) ou verifique os logs
5. **Validar**: Aceda à página Artigos do website para ver os artigos sincronizados

## Suporte

Para mais informações sobre o Heartbeat, consulte:
- `references/periodic-updates.md` - Documentação completa do Heartbeat (incluindo todos os comandos disponíveis)
- `server/_core/heartbeat.ts` - Implementação do SDK
- `server/routers/articles.ts` - tRPC router para artigos
- `server/handlers/syncArticles.ts` - Handler de sincronização

Para questões sobre o website, consulte a documentação do projeto ou a Management UI do Manus.
