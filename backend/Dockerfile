
FROM node:20.18.0

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

EXPOSE 8081

CMD [ "npm", "start" ]