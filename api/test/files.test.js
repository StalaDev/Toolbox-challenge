const request = require('supertest')
const { expect } = require('chai')
const nock = require('nock')
const url = require('url')

const app = require('../src/app')
const config = require('../src/config')

function getApiScope () {
  const parsed = new url.URL(config.externalApiBaseUrl)
  const base = `${parsed.protocol}//${parsed.host}`
  return {
    base,
    prefix: parsed.pathname.replace(/\/$/, '')
  }
}

function mockFilesList (scope, files) {
  return nock(scope.base)
    .get(`${scope.prefix}/files`)
    .reply(200, { files })
}

function mockFileContent (scope, fileName, csv) {
  return nock(scope.base)
    .get(`${scope.prefix}/file/${fileName}`)
    .reply(200, csv)
}

describe('Files API', function () {
  this.timeout(5000)

  const scope = getApiScope()

  before(() => {
    nock.disableNetConnect()
    nock.enableNetConnect('127.0.0.1')
  })

  after(() => {
    nock.enableNetConnect()
  })

  afterEach(() => {
    if (!nock.isDone()) {
      const pending = nock.pendingMocks()
      nock.cleanAll()
      throw new Error(`Pending mocks: ${pending.join(', ')}`)
    }
    nock.cleanAll()
  })

  it('GET /files/data should return an array of files', async function () {
    const files = ['test1.csv', 'test2.csv']
    mockFilesList(scope, files)

    files.forEach((file, index) => {
      const csv = index === 0
        ? 'file,text,number,hex\ntest1.csv,foo,10,abc123\ntest1.csv,bar,20,def456'
        : 'file,text,number,hex\ntest2.csv,baz,30,123abc'
      mockFileContent(scope, file, csv)
    })

    const res = await request(app).get('/files/data').expect(200)

    expect(res.body).to.be.an('array')
    expect(res.body).to.have.length(2)
    res.body.forEach(item => {
      expect(item).to.have.property('file')
      expect(item).to.have.property('lines')
      expect(item.lines).to.be.an('array')
      item.lines.forEach(line => {
        expect(line).to.include.all.keys('text', 'number', 'hex')
      })
    })
  })

  it('GET /files/data?fileName=<valid> should return only that file', async function () {
    const files = ['single.csv']
    mockFilesList(scope, files)

    const listRes = await request(app).get('/files/list').expect(200)

    expect(listRes.body).to.be.an('array')
    expect(listRes.body).to.deep.equal(files)

    const fileName = listRes.body[0]

    mockFileContent(scope, 'single.csv', 'file,text,number,hex\nsingle.csv,only,42,aa11bb')

    const res = await request(app)
      .get('/files/data')
      .query({ fileName })
      .expect(200)

    expect(res.body).to.be.an('array')
    expect(res.body).to.have.length(1)
    res.body.forEach(file => {
      expect(file.file).to.equal(fileName)
    })
  })

  it('GET /files/data with invalid fileName should return 400', async function () {
    const res = await request(app)
      .get('/files/data')
      .query({ fileName: '../../etc/passwd' })
      .expect(400)

    expect(res.body).to.have.property('message')
    expect(res.body).to.have.property('code')
    expect(res.body.code).to.equal('INVALID_FILENAME')
  })

  it('GET /files/data should discard invalid CSV lines and return only valid ones', async function () {
    const files = ['mixed.csv']
    mockFilesList(scope, files)

    const csv = [
      'file,text,number,hex',
      'mixed.csv,ok1,10,abcdef',
      'mixed.csv,,20,abc123',
      'mixed.csv,ok2,notANumber,123abc',
      'mixed.csv,ok3,30,'
    ].join('\n')

    mockFileContent(scope, 'mixed.csv', csv)

    const res = await request(app)
      .get('/files/data')
      .expect(200)

    expect(res.body).to.be.an('array').with.length(1)
    const file = res.body[0]

    expect(file.file).to.equal('mixed.csv')
    expect(file.lines).to.be.an('array')

    // Solo la línea válida debería quedar
    expect(file.lines).to.have.length(1)
    expect(file.lines[0]).to.include({
      text: 'ok1',
      number: 10,
      hex: 'abcdef'
    })
  })

  it('GET /files/data should return 500 if the external API fails', async function () {
    nock(scope.base)
      .get(`${scope.prefix}/files`)
      .reply(500, { message: 'External API error' })

    const res = await request(app)
      .get('/files/data')
      .expect(500)

    expect(res.body).to.have.property('message')
  })

  it('GET /files/data should handle an empty CSV file gracefully', async function () {
    const files = ['empty.csv']
    mockFilesList(scope, files)

    mockFileContent(scope, 'empty.csv', 'file,text,number,hex\n')

    const res = await request(app)
      .get('/files/data')
      .expect(200)

    expect(res.body).to.be.an('array')
    expect(res.body).to.have.length(0)
  })
})
