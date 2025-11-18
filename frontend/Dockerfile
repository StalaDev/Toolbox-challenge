# Usamos Node 16 porque el enunciado lo pide para el frontend
FROM node:16-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

ENV NODE_ENV=development
ENV REACT_APP_API_BASE_URL=http://localhost:3001

# CRA / React suele correr en el puerto 3000 dentro del contenedor
EXPOSE 3000

# Comando para levantar el front (igual que local)
CMD ["npm", "start"]
