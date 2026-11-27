# Deploy e qualidade

## Repositório
Aponte o remoto `origin` para o repositório GitLab do novo projeto e ajuste a branch principal conforme a convenção do time (ex.: `master` ou `main`). As seções abaixo descrevem o pipeline compartilhado da empresa; nomes de imagem, variáveis e gatilhos seguem o repositório configurado.

## Como o GitLab publica
O `.gitlab-ci.yml` usa o pipeline compartilhado da Tribo DevOps (`desenvolvimento-interno/tribo-devops/pipelines/pipelines`, arquivo `.build-gitlab-ci.yml`):

```
verificar (tsc + oxlint) → build (docker/Dockerfile) → push (registry) → trigger_deploy (Helm/K8s)
```

- `FRAMEWORK: nginx` → o build usa o `docker/Dockerfile` (apontado por `DOCKERFILE`/`DOCKERFILE_PATH` no `.gitlab-ci.yml`), com o **contexto de build na raiz** (`CONTEXT_BUILD="."`, para o `.dockerignore` e os `COPY` valerem): build do Vite com Node 24 e `dist/` servido pelo nginx endurecido do Harbor (`harbor.fiesc.com.br/hardened-images/nginx:1.31`) na porta **8080**, com `docker/nginx.conf`. O `.dockerignore` permanece na raiz (é lido do contexto de build).
- Imagem: `IMAGE_NAME: web`, tag `{ambiente}-{AAAAMMDD}-{nº do pipeline}`.
- **Gatilho:**
  - push no `master` → `prd` automático, **só se** `PIPELINE_TRIGGER=true` estiver nas variáveis do projeto;
  - push no `develop` → `hml1` (mesma condição);
  - sem isso: manual, em **Build › Pipelines › Run pipeline**, escolhendo `ENVIRONMENT` (padrão `hml1`).

### Variáveis a configurar no GitLab (Settings › CI/CD › Variables)
Pedir à Tribo DevOps os valores, como nos demais projetos:

| Variável | Para quê |
|---|---|
| `PIPELINE_TRIGGER` | `true` para publicar sozinho no push |
| `REGISTRY_HOSTNAME`, `REGISTRY_NAMESPACE`, `REGISTRY_USER` (base64), `REGISTRY_PASSWORD` | push da imagem |
| `PIPELINE_PROJECT_ID`, `PIPELINE_TRIGGER_TOKEN` | disparo do deploy (Helm) |
| `NPM_AUDIT_ANALYSIS`, `SNYK_ANALYSIS`, `DTRACK_ANALYSIS`, `HARBOR_ANALYSIS` | opcionais: análises de segurança (o `npm audit` só roda com `FRAMEWORK` node/nuxt) |

No projeto de deploy (Helm), o container escuta na **8080**.

## Verificações
- **No GitLab:** job `verificar` (stage `.pre`): `npx tsc -b` e `npx oxlint`. Bloqueia o build se falhar.
- **Local:** hook `pre-push` (`.githooks/pre-push`) roda as mesmas verificações antes do push. É ligado pelo `npm install` (script `prepare`, `core.hooksPath=.githooks`).

## Dados
Não há back-end: os dados de exemplo ficam no `localStorage` do navegador; as anotações vão para o Supabase (tabela `pins`), acessado direto do navegador.
