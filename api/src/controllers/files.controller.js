const filesService = require('../services/files.service')

async function getFilesData (req, res, next) {
  try {
    const data = await filesService.getFilesData({
      fileName: req.query.fileName
    })
    res.json(data)
  } catch (err) {
    next(err)
  }
}

async function getFileList (req, res, next) {
  try {
    const list = await filesService.getFileList()
    res.json(list)
  } catch (err) {
    next(err)
  }
}

module.exports = {
  getFilesData,
  getFileList
}
