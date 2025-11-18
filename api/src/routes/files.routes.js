const express = require('express')
const router = express.Router()
const filesController = require('../controllers/files.controller')

router.get('/data', filesController.getFilesData)

router.get('/list', filesController.getFileList)

module.exports = router
