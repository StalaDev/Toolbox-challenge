import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001';

export const fetchFiles = createAsyncThunk(
  'files/fetchFiles',
  async (fileName, { rejectWithValue }) => {
    try {
      let url = `${API_BASE_URL}/files/data`;
      if (fileName) {
        url += `?fileName=${encodeURIComponent(fileName)}`;
      }

      const res = await fetch(url);

      if (!res.ok) {
        const message = `Error ${res.status} fetching files`;
        return rejectWithValue(message);
      }

      const data = await res.json();
      return data;
    } catch (err) {
      return rejectWithValue(err.message || 'Network error fetching files');
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
  filter: '',
};

const filesSlice = createSlice({
  name: 'files',
  initialState,
  reducers: {
    setFilter(state, action) {
      state.filter = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchFiles.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFiles.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(fetchFiles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Error fetching files';
      });
  },
});

export const { setFilter } = filesSlice.actions;
export default filesSlice.reducer;
