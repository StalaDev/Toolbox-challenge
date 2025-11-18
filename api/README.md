# API

## Descripción
Servicio HTTP basado en Node.js y Express que consulta la API externa echo-serv.tbxnet.com, procesa archivos CSV y entrega los datos normalizados a consumidores internos. La aplicación organiza la lógica de negocio en servicios especializados y utiliza una clase de error personalizada para respuestas consistentes.

## Requisitos
- Node.js 14.x
- npm 6 o superior

## Instalación y ejecución local
1. Situarse en la carpeta api.
2. Instalar dependencias con `npm install`.
3. Crear un archivo `.env` utilizando el ejemplo de la sección de variables.
4. Ejecutar con recarga usando `npm run dev`.
5. Iniciar en modo producción local con `npm start`.

## Ejecución de tests
- Ejecutar la suite con `npm test`, que utiliza Mocha, Chai, Supertest y Nock para validar los flujos principales.

## Estructura del proyecto
- `src/app.js`: Configuración de Express, middlewares y manejador global de errores.
- `src/server.js`: Inicialización del servidor y registro de parámetros de arranque.
- `src/config.js`: Lectura y saneamiento de variables de entorno.
- `src/routes/`: Definición de rutas REST públicas.
- `src/controllers/`: Orquestación de solicitudes HTTP y respuestas JSON.
- `src/services/`: Lógica de negocio, cliente HTTP hacia la API externa y parser CSV.
- `src/validators/`: Validaciones de parámetros de entrada, incluido `fileName`.
- `src/errors/`: Implementación de AppError y utilidades relacionadas.
- `src/logger.js`: Logger básico orientado a consola.
- `test/`: Pruebas de integración con mocks del API externo.

## Tecnologías utilizadas
- Express 5 como framework HTTP.
- Axios para la comunicación con la API externa.
- dotenv para la gestión de configuración por entorno.
- Mocha, Chai, Supertest y Nock como stack de pruebas.

## Variables de entorno
Ejemplo de `.env`:

PORT=3001 
EXTERNAL_API_BASE_URL=https://echo-serv.tbxnet.com/v1/secret
EXTERNAL_API_KEY=Bearer aSuperSecretKey 
CORS_ORIGIN=http://localhost:3000

# Descripción de variables:
- `PORT`: Puerto del servidor Express.
- `EXTERNAL_API_BASE_URL`: URL base utilizada por el cliente HTTP.
- `EXTERNAL_API_KEY`: Token Bearer requerido por la API externa.
- `CORS_ORIGIN`: Origen permitido para solicitudes del frontend.

## Endpoints

### GET /files/data
- Parámetros opcionales: `fileName` (query). Debe finalizar en `.csv` y contener solo caracteres alfanuméricos, guiones, guiones bajos o puntos.
- Comportamiento: Obtiene la lista completa de archivos o uno específico, descarga el CSV correspondiente, descarta filas inválidas y responde con `{ file, lines: [{ text, number, hex }] }`.
- Ejemplo de respuesta:
[ { "file": "test1.csv", "lines": [ { "text": "foo", "number": 10, "hex": "abc123" }, { "text": "bar", "number": 20, "hex": "def456" } ] } ]

- Manejo de errores: devuelve 400 para nombres inválidos, 404 cuando el archivo no existe en la API externa y 502 si ocurre un problema al recuperar datos remotos.

### GET /files/list
- Comportamiento: Recupera la lista de archivos disponibles desde la API externa y la expone tal cual.
- Manejo de errores: retorna 502 cuando la API externa falla o responde de forma inesperada.

## Decisiones de diseño
- Separación entre controladores y servicios para mantener la capa HTTP desacoplada de la lógica de negocio.
- Parser CSV propio para aplicar reglas de validación específicas sin dependencias externas adicionales.
- Cliente Axios centralizado con configuración de base URL, headers y timeout para asegurar consistencia en las solicitudes externas.