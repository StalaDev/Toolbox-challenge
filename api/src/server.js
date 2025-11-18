if (typeof Object.hasOwn !== 'function') {
  Object.hasOwn = function (obj, prop) {
    return Object.prototype.hasOwnProperty.call(obj, prop)
  }
}
const config = require('./config')
const app = require('./app')
const logger = require('./logger')

const PORT = config.port

app.listen(PORT, () => {
  logger.info(`API listening on port ${PORT}`)
  logger.info(`External API base URL: ${config.externalApiBaseUrl}`)
})
