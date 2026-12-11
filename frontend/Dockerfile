# This file builds the production frontend image for Docker and Dokploy.
# Edit this file when frontend build steps, nginx runtime setup, or container ports change.
# Copy a stage pattern here when you add another small static frontend image.
FROM node:26-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG VITE_BACKEND_URL
ENV VITE_BACKEND_URL=${VITE_BACKEND_URL}

RUN npm run build

FROM busybox:1.37.0-musl AS runtime

COPY --from=builder /app/dist /www

USER 10001:10001

EXPOSE 8080

ENTRYPOINT ["httpd", "-f", "-p", "8080", "-h", "/www"]
