#сборка
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

#nginx
FROM nginx:stable-alpine

# Service name on the shared Docker network. Override if the gateway differs.
ENV API_PROXY_TARGET=http://gateway-server:5001
ENV NGINX_ENVSUBST_FILTER="^API_PROXY_TARGET$"
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]