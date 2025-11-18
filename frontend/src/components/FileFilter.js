import React from 'react';
import { Form, Row, Col } from 'react-bootstrap';

function FileFilter({ fileList, selectedFile, onChange, disabled }) {
  return (
    <Form>
      <Row className="align-items-end">
        <Col md={6} lg={4}>
          <Form.Group controlId="fileFilter">
            <Form.Label>Filter by file</Form.Label>
            <Form.Select
              value={selectedFile}
              onChange={e => onChange(e.target.value)}
              disabled={disabled}
            >
              <option value="">All files</option>
              {fileList.map(file => (
                <option key={file} value={file}>
                  {file}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
    </Form>
  );
}

export default FileFilter;
