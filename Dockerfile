FROM node:20-alpine
WORKDIR /app
COPY package.json server.json glama.json LICENSE README.md ./
COPY bin/skdatalabs-b2b-mcp.mjs ./bin/skdatalabs-b2b-mcp.mjs
ENV NODE_ENV=production
USER node
ENTRYPOINT ["node", "bin/skdatalabs-b2b-mcp.mjs"]
