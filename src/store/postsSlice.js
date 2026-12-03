import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { postsApi } from '../services/postsApi';

const initialState = {
  items: [],
  status: 'idle',
  error: null,
  search: '',
  isCreating: false,
  deletingId: null,
};

function getErrorMessage(payload, error, fallback) {
  if (typeof payload === 'string' && payload) {
    return payload;
  }

  if (typeof error.message === 'string' && error.message) {
    return error.message;
  }

  return fallback;
}

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (search, { getState, rejectWithValue }) => {
    const term = search === undefined ? getState().posts.search : search;

    try {
      return await postsApi.list(term);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const createPost = createAsyncThunk(
  'posts/createPost',
  async ({ name, description }, { rejectWithValue }) => {
    try {
      return await postsApi.create({ name, description });
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const deletePost = createAsyncThunk('posts/deletePost', async (id, { rejectWithValue }) => {
  try {
    return await postsApi.remove(id);
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = getErrorMessage(
          action.payload,
          action.error,
          'No se pudieron cargar los posts',
        );
      })
      .addCase(createPost.pending, (state) => {
        state.isCreating = true;
        state.error = null;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.isCreating = false;

        if (action.payload && !state.items.some((post) => post.id === action.payload.id)) {
          state.items.unshift(action.payload);
        }
      })
      .addCase(createPost.rejected, (state, action) => {
        state.isCreating = false;
        state.error = getErrorMessage(action.payload, action.error, 'No se pudo crear el post');
      })
      .addCase(deletePost.pending, (state, action) => {
        state.deletingId = action.meta.arg;
        state.error = null;
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        const deletedId = action.payload?.id ?? action.meta.arg;

        state.deletingId = null;
        state.items = state.items.filter((post) => post.id !== deletedId);
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.deletingId = null;
        state.error = getErrorMessage(action.payload, action.error, 'No se pudo eliminar el post');
      });
  },
});

export const { setSearch, clearError } = postsSlice.actions;

export const selectPosts = (state) => state.posts.items;
export const selectPostsStatus = (state) => state.posts.status;
export const selectPostsError = (state) => state.posts.error;
export const selectPostsSearch = (state) => state.posts.search;
export const selectIsCreating = (state) => state.posts.isCreating;
export const selectDeletingId = (state) => state.posts.deletingId;

export default postsSlice.reducer;
