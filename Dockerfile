FROM node:20-alpine
WORKDIR /app
COPY package.json server.json ./
COPY bin ./bin
RUN chmod +x ./bin/server.js
ENTRYPOINT ["node", "./bin/server.js"]
