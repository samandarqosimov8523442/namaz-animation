# Remotion render servisi (Railway / istalgan Docker host)
# Chromium uchun kerakli tizim kutubxonalari + ffmpeg + Remotion'ning headless shell'i
FROM node:20-bookworm-slim

ENV DEBIAN_FRONTEND=noninteractive \
    NODE_ENV=production \
    REMOTION_CONCURRENCY=4 \
    COMPOSITION=RamadanEn \
    AUDIO=public/voice-en-ramadan.mp3 \
    OUT=out/cloud-render.mp4 \
    PORT=8080

RUN apt-get update && apt-get install -y --no-install-recommends \
      ffmpeg ca-certificates fonts-dejavu-core fonts-noto-core fonts-noto-color-emoji \
      libnss3 libnspr4 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 libxkbcommon0 \
      libxcomposite1 libxdamage1 libxfixes3 libxrandr2 libgbm1 libasound2 \
      libpango-1.0-0 libcairo2 libxshmfence1 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package.json package-lock.json* ./
# devDependencies ham kerak: @remotion/cli va remotion render uchun
RUN npm ci || npm install
COPY . .

# Remotion Chrome Headless Shell'ni build vaqtida yuklab qo'yamiz (runtime'da internet kutmaslik uchun)
RUN npx remotion browser ensure || true

EXPOSE 8080
CMD ["node", "docker/server.mjs"]
