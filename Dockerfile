FROM node:20-alpine

LABEL maintainer="git@aungmyokyaw.com"

WORKDIR /home/aungmyokyaw

# Copy package files first for better caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

ENTRYPOINT ["node", "src/index.js"]
