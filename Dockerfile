# Etapa 1: Build (usa Node para instalar y compilar)
FROM node:20-alpine AS builder

WORKDIR /app

# Copia solo lo necesario para instalar dependencias primero (mejora cache)
COPY package*.json ./
RUN npm ci

# Copia el resto del código fuente
COPY . .

# Construye la app para producción
RUN npm run build

# Etapa 2: Servir con Nginx (imagen muy pequeña)
FROM nginx:alpine

# Copia los archivos compilados de la etapa anterior
COPY --from=builder /app/dist /usr/share/nginx/html

# Copia configuración personalizada de Nginx (opcional pero recomendado)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Puerto que expone (Coolify lo usa por defecto 80)
EXPOSE 80

# Inicia Nginx
CMD ["nginx", "-g", "daemon off;"]