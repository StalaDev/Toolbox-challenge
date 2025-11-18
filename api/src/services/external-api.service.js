const axios = require('axios')
const config = require('../config')

const client = axios.create({
  baseURL: config.externalApiBaseUrl,
  headers: {
    authorization: config.externalApiKey
  },
  timeout: 5000
})

async function fetchFilesList () {
  const res = await client.get('/files')
  return res.data.files || []
}

async function fetchFileContent (fileName) {
  const res = await client.get(`/file/${fileName}`)
  return res.data
}

module.exports = {
  fetchFilesList,
  fetchFileContent
}
