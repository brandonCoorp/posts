import { configureStore } from '@reduxjs/toolkit';

import postsReducer from '../store/postsSlice';

export const store = configureStore({
  reducer: {
    posts: postsReducer,
  },
});
