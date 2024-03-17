FROM node:18.6.0-alpine3.15

WORKDIR /frontend

COPY package.json .

RUN npm install

COPY . .

RUN npm run build