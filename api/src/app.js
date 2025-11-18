if (typeof Object.hasOwn !== 'function') {
  Object.hasOwn = function (obj, prop) {
    return Object.prototype.hasOwnProperty.call(obj, prop)
  }
}
const express = require('express')
const cors = require('cors')
const filesRouter = require('./routes/files.routes')
const config = require('./config')
const AppError = require('./errors/app-errors')
const logger = require('./logger')

const app = express()

app.use(
  cors({
    origin: config.corsOrigin
  })
)

app.use(express.json())

app.use('/files', filesRouter)

app.use((err, req, res, next) => {
  logger.error(err)

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message,
      code: err.code
    })
  }

  res.status(500).json({
    message: 'Internal server error',
    code: 'INTERNAL_SERVER_ERROR'
  })
})

module.exports = app
