

FROM node:20.18.0

WORKDIR /app

COPY package*.json .

RUN npm ci

COPY . .

RUN npm run build

CMD [ "npx","serve","build" ]