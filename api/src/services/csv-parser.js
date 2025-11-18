function parseCsvContent (csvString) {
  if (!csvString) return []

  const lines = csvString
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)

  if (lines.length <= 1) return []

  const [, ...rows] = lines

  const result = []

  for (const row of rows) {
    const cols = row.split(',')
    if (cols.length !== 4) continue

    const [file, text, numberStr, hex] = cols
    const number = Number(numberStr)

    if (!file || !text || Number.isNaN(number) || !hex) continue

    result.push({ file, text, number, hex })
  }

  return result
}

module.exports = { parseCsvContent }
