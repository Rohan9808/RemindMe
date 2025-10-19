FROM node:18
WORKDIR /app
copy package*.json ./
RUN npm install
COPY . .
EXPOSE 5002
CMD ["node", "index.js"]