FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ENV VITE_API_URL=""
RUN VITE_API_URL=/ npm run build
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3001
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
COPY server ./server
COPY scripts/seed-*.mjs ./scripts/
RUN mkdir -p /app/.files && chown -R node:node /app
USER node
EXPOSE 3001
CMD ["node","server/index.mjs"]
