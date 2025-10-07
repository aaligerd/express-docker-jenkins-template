FROM node:lts AS build
WORKDIR /var/app/src
COPY package*.json ./
RUN npm install
COPY . .


FROM node:18-alpine
WORKDIR /var/app/src
COPY package*.json ./
RUN npm ci --only=production
COPY --from=build /var/app/src ./
RUN rm -rf node_modules/.cache
EXPOSE 5500
CMD [ "node","server.js" ]