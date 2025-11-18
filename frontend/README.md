# Frontend

## Descripción
Aplicación React que consume la API interna para presentar un listado de archivos con sus registros, permitiendo filtrar por nombre y visualizando los resultados en una tabla construida con componentes de React Bootstrap.

## Requisitos
- Node.js 16.x
- npm 7 o superior

## Instalación y ejecución local
1. Situarse en la carpeta frontend.
2. Instalar dependencias con `npm install`.
3. Crear un archivo `.env` con: REACT_APP_API_BASE_URL=http://localhost:3001
4. Ejecutar en desarrollo con `npm start`.
5. Generar un build optimizado mediante `npm run build`.

## Ejecución de tests
- Ejecutar las pruebas unitarias con `npm test`, basadas en Jest y React Testing Library.

## Estructura del proyecto
- `src/App.js`: Componente principal que conecta Redux, gestiona filtros y renderiza la interfaz.
- `src/components/FileFilter.js`: Selector de archivos que muestra las opciones disponibles.
- `src/components/FileTable.js`: Tabla que presenta los registros obtenidos del backend.
- `src/api/filesApi.js`: Funciones utilitarias para llamar a los endpoints del backend.
- `src/store/filesSlice.js`: Slice de Redux Toolkit con estado, reducers y thunks para la carga remota.
- `src/store/index.js`: Configuración del store Redux.
- `src/App.test.js`: Pruebas de componentes que validan estados clave de la UI.
- `public/`: Recursos estáticos proporcionados por Create React App.
- `package.json`: Dependencias, scripts y configuración de motores de Node.

## Tecnologías utilizadas
- React con componentes funcionales y hooks.
- Redux Toolkit y React Redux para la gestión de estado global.
- React Bootstrap y Bootstrap 5 para la capa visual.
- Fetch API para las solicitudes HTTP.
- Jest y React Testing Library para la automatización de pruebas.

## Variables de entorno
Ejemplo de `.env`:
REACT_APP_API_BASE_URL=http://localhost:3001

## Descripción:
- `REACT_APP_API_BASE_URL`: URL base del backend utilizada por las funciones de `filesApi`.

## Decisiones de diseño
- Integración de Redux Toolkit para centralizar la lógica de carga y los estados de error, manteniendo la UI sincronizada.
- Transformación de los datos provenientes del backend en el componente principal antes de entregarlos a la tabla, preservando a FileTable como componente presentacional.
- Componente de filtro desacoplado que comunica cambios mediante props, facilitando la reutilización y manteniendo la lógica de selección contenida.