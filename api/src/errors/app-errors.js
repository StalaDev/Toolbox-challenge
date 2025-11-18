class AppError extends Error {
  constructor (statusCode, message, code) {
    super(message)
    this.statusCode = statusCode || 500
    this.code = code || 'INTERNAL_ERROR'

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AppError)
    }
  }
}

module.exports = AppError
