const { fetchFilesList, fetchFileContent } = require('./external-api.service')
const { parseCsvContent } = require('./csv-parser')
const { validateFileName } = require('../validators/files.validator')
const AppError = require('../errors/app-errors')
const logger = require('../logger')

function mapExternalApiError (err, fileName) {
  const status = err && err.response && err.response.status

  if (status === 404) {
    return new AppError(404, `File not found: ${fileName}`, 'FILE_NOT_FOUND')
  }

  if (status >= 500 && status < 600) {
    return new AppError(
      502,
      `Error fetching file from external API: ${fileName}`,
      'EXTERNAL_API_ERROR'
    )
  }

  return new AppError(
    502,
    `Unexpected error fetching file: ${fileName}`,
    'EXTERNAL_API_ERROR'
  )
}

async function getFilesData ({ fileName }) {
  let files = []

  if (fileName) {
    validateFileName(fileName)
    files = [fileName]
  } else {
    files = await fetchFilesList()
  }

  const results = []

  for (const file of files) {
    try {
      const csv = await fetchFileContent(file)
      const parsed = parseCsvContent(csv)

      if (parsed.length > 0) {
        results.push({
          file,
          lines: parsed.map(line => ({
            text: line.text,
            number: line.number,
            hex: line.hex
          }))
        })
      }
    } catch (err) {
      logger.error(`Error fetching file ${file}: ${err.message}`)

      if (fileName) {
        throw mapExternalApiError(err, file)
      }
    }
  }

  return results
}

async function getFileList () {
  try {
    return await fetchFilesList()
  } catch (err) {
    logger.error(`Error fetching file list: ${err.message}`)
    throw new AppError(
      502,
      'Error fetching file list from external API',
      'EXTERNAL_API_ERROR'
    )
  }
}

module.exports = {
  getFilesData,
  getFileList
}
