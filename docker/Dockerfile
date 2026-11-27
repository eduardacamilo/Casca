# Build do Vite com os arquivos estáticos servidos pelo nginx endurecido do
# Harbor, na porta 8080.
#
# O contexto de build continua sendo a raiz do repositório (CONTEXT_BUILD="."),
# então os COPY abaixo usam caminhos relativos à raiz. Só o Dockerfile e o
# nginx.conf vivem em docker/.

# Build
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
# --ignore-scripts: o "prepare" liga os git hooks, que não existem aqui.
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY . .
RUN npm run build

# Produção
FROM harbor.fiesc.com.br/hardened-images/nginx:1.31
COPY --from=build /app/dist /usr/share/nginx/html
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
