require('dotenv').config()

function getEnv (name, defaultValue) {
  const value = process.env[name]
  if (value === undefined || value === '') {
    return defaultValue
  }
  return value
}

const config = {
  port: Number(getEnv('PORT', 3001)),
  externalApiBaseUrl: getEnv(
    'EXTERNAL_API_BASE_URL',
    'https://echo-serv.tbxnet.com/v1/secret'
  ),
  externalApiKey: getEnv('EXTERNAL_API_KEY', 'Bearer aSuperSecretKey'),
  corsOrigin: getEnv('CORS_ORIGIN', 'http://localhost:3000')
}

module.exports = config
