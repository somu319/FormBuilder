FROM node:22-alpine AS base
WORKDIR /app
COPY package.json ./
COPY apps/web/package.json apps/web/package.json
COPY packages/shared-types/package.json packages/shared-types/package.json
COPY packages/form-engine/package.json packages/form-engine/package.json
RUN npm install
COPY . .
RUN npm run build -w @formbuilder/web
EXPOSE 3000
CMD ["npm", "run", "start", "-w", "@formbuilder/web"]
