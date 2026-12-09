
FROM node
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY ./services/notification/package*.json ./services/notification/
RUN cd services/notification && npm install

COPY services/notification ./services/notification
COPY shared ./shared

WORKDIR /app/services/notification

CMD [ "npm", "start" ]
