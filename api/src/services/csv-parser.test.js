const { expect } = require('chai')
const { parseCsvContent } = require('../src/services/csv-parser')

describe('parseCsvContent', () => {
  it('should return empty array for empty or null input', () => {
    expect(parseCsvContent('')).to.deep.equal([])
    expect(parseCsvContent(null)).to.deep.equal([])
  })

  it('should ignore header and parse valid rows', () => {
    const csv = [
      'file,text,number,hex',
      'test.csv,hello,10,abcdef',
      'test.csv,world,20,123abc'
    ].join('\n')

    const result = parseCsvContent(csv)

    expect(result).to.have.length(2)
    expect(result[0]).to.deep.include({
      file: 'test.csv',
      text: 'hello',
      number: 10,
      hex: 'abcdef'
    })
  })

  it('should discard rows with wrong number of columns', () => {
    const csv = [
      'file,text,number,hex',
      'test.csv,ok,10,abcdef',
      'test.csv,missing-hex,10', // solo 3 columnas
      'test.csv,too,many,cols,here' // 5 columnas
    ].join('\n')

    const result = parseCsvContent(csv)

    expect(result).to.have.length(1)
    expect(result[0].text).to.equal('ok')
  })

  it('should discard rows with invalid number or empty fields', () => {
    const csv = [
      'file,text,number,hex',
      'test.csv,ok,10,abcdef',
      'test.csv,,20,abc123', // text vacío
      'test.csv,badNaN,notANumber,aa', // number inválido
      'test.csv,emptyHex,30,' // hex vacío
    ].join('\n')

    const result = parseCsvContent(csv)

    expect(result).to.have.length(1)
    expect(result[0].text).to.equal('ok')
    expect(result[0].number).to.equal(10)
  })
})
