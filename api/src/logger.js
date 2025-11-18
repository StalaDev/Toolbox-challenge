const formatMessage = (level, message, meta = {}) => {
  const timestamp = new Date().toISOString()
  const metaString = Object.keys(meta).length > 0 ? ` ${JSON.stringify(meta)}` : ''
  return `[${timestamp}] ${level.toUpperCase()}: ${message}${metaString}`
}

const logger = {
  info (message, meta) {
    console.log(formatMessage('info', message, meta))
  },
  error (message, meta) {
    console.error(formatMessage('error', message instanceof Error ? message.message : message, meta))
    if (message instanceof Error) {
      console.error(message.stack)
    }
  }
}

module.exports = logger
