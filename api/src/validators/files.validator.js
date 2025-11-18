const AppError = require('../errors/app-errors')

function validateFileName (fileName) {
  if (!fileName || typeof fileName !== 'string') {
    throw new AppError(400, 'fileName query param is required', 'INVALID_FILENAME')
  }

  if (!fileName.endsWith('.csv')) {
    throw new AppError(400, 'fileName must end with .csv', 'INVALID_FILENAME')
  }

  const isValid = /^[\w.-]+$/.test(fileName)
  if (!isValid) {
    throw new AppError(400, 'fileName contains invalid characters', 'INVALID_FILENAME')
  }
}

module.exports = {
  validateFileName
}
