FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev --ignore-scripts --no-audit --no-fund
COPY . .
ENTRYPOINT ["node", "bin/tdqs_glama_wrapper.mjs"]
