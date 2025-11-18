const API_URL = process.env.REACT_APP_API_BASE_URL;

export async function fetchFilesData(fileName) {
  const url = fileName
    ? `${API_URL}/files/data?fileName=${encodeURIComponent(fileName)}`
    : `${API_URL}/files/data`;

  const res = await fetch(url);
  if (!res.ok) throw new Error('Error fetching files data');
  return res.json();
}

export async function fetchFileList() {
  const res = await fetch(`${API_URL}/files/list`);
  if (!res.ok) throw new Error('Error fetching file list');

  const data = await res.json();

  if (Array.isArray(data)) {
    return data.filter(item => typeof item === 'string');
  }

  if (data && Array.isArray(data.files)) {
    return data.files.filter(item => typeof item === 'string');
  }

  return [];
}