import React, { useEffect, useState } from 'react'
import { Container, Spinner, Alert, Card } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'

import FileTable from './components/FileTable'
import FileFilter from './components/FileFilter'
import { fetchFileList } from './api/filesApi'
import { fetchFiles, setFilter } from './store/filesSlice'

function flattenAndSortFilesData (apiData) {
  const rows = []

  apiData.forEach(file => {
    file.lines.forEach(line => {
      rows.push({
        file: file.file,
        text: line.text,
        number: line.number,
        hex: line.hex
      })
    })
  })

  function extractNumber (fileName) {
    const match = fileName.match(/\d+/)
    return match ? Number(match[0]) : Infinity
  }

  rows.sort((a, b) => {
    const numA = extractNumber(a.file)
    const numB = extractNumber(b.file)

    if (numA !== numB) return numA - numB
    return a.text.localeCompare(b.text)
  })

  return rows
}

function App () {
  const dispatch = useDispatch()

  const {
    items: filesData,
    loading,
    error,
    filter
  } = useSelector(state => state.files)

  const [fileList, setFileList] = useState([])

  useEffect(() => {
    dispatch(fetchFiles())
  }, [dispatch])

  useEffect(() => {
    fetchFileList()
      .then(files => {
        const sorted = [...files].sort((a, b) =>
          a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
        )
        setFileList(sorted)
      })
      .catch(err => console.error(err))
  }, [])

  const handleFilterChange = (value) => {
    dispatch(setFilter(value))

    const trimmed = value.trim()
    dispatch(fetchFiles(trimmed || undefined))
  }

  const rows = flattenAndSortFilesData(filesData)

  return (
    <div>
      <div
        style={{
          backgroundColor: '#ff6b6b',
          padding: '12px 24px',
          color: '#fff',
          fontWeight: 'bold'
        }}
      >
        React Test App
      </div>

      <Container className='mt-4'>
        <Card>
          <Card.Header>
            <FileFilter
              fileList={fileList}
              selectedFile={filter}
              onChange={handleFilterChange}
              disabled={loading}
            />
          </Card.Header>

          <Card.Body>
            <div style={{ minHeight: '3rem' }}>
              {loading && (
                <div className='d-flex align-items-center'>
                  <Spinner animation='border' size='sm' className='me-2' />
                  <span>Loading data...</span>
                </div>
              )}

              {!loading && error && (
                <Alert variant='danger' className='mb-0'>
                  {error}
                </Alert>
              )}
            </div>

            {!loading && !error && <FileTable rows={rows} />}
          </Card.Body>
        </Card>
      </Container>
    </div>
  )
}

export default App
