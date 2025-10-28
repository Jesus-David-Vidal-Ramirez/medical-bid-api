FROM node:22-alpine

WORKDIR /usr/src

COPY ["package.json", "package-lock.json", "./"]

RUN npm install

COPY . .
