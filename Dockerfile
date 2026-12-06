FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG VITE_API_BASE_URL=/api
ARG VITE_SPORTS_API_URL=/api/v1
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_SPORTS_API_URL=$VITE_SPORTS_API_URL

RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.frontend.conf /etc/nginx/conf.d/default.conf

EXPOSE 8000
