# Usamos Node 14 porque el enunciado lo pide para el API
FROM node:14-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /usr/src/app

COPY package*.json ./

# Instalamos dependencias 
RUN npm install --production


COPY . .

ENV NODE_ENV=production
ENV PORT=3001

EXPOSE 3001

# Comando por defecto
CMD ["npm", "start"]
