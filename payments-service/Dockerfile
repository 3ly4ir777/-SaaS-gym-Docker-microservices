# # 1. Usar una imagen base de Node.js (versión 18 o 20 recomendada)
# FROM node:20-slim

# # 2. Definir el directorio de trabajo dentro del contenedor
# WORKDIR /usr/src/app

# # 3. Copiar archivos de dependencias
# COPY package*.json ./

# # 4. Instalar dependencias del proyecto
# RUN npm install

# # 5. Copiar el resto del código fuente al contenedor
# COPY . .

# # 6. Generar la carpeta 'dist' con el build de producción
# RUN npm run build

# # 7. Exponer el puerto en el que corre NestJS (por defecto 3000)
# EXPOSE 3000

# # 8. Comando para iniciar la aplicación en modo producción
# CMD ["npm", "run", "start:prod"]


# version 1.0
FROM node:20-alpine

#create app directory
WORKDIR /usr/src/app

#install dependencies
RUN npm install -g pnpm@9.0

#install app dependencies
COPY package*.json ./ pnpm-lock.yaml* ./

#Instal dependencies
RUN pnpm install

#coping source code
COPY . .

#expose the portthe app runs on
EXPOSE 3000

#start the app
CMD ["pnpm", "start", "run", "star:dev"]


