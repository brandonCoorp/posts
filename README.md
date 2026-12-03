# React + Vite

Este proyecto usa Redux Toolkit para el estado de los posts.

## Redux

- `src/app/store.js`: store de la aplicacion.
- `src/features/posts/postsApi.js`: llamadas HTTP a la API de posts.
- `src/features/posts/postsSlice.js`: estado, thunks y selectores de posts.

La URL base se configura con `VITE_API_URL` (por defecto `http://localhost:3000/api-posts`).

```jsx
import { useDispatch, useSelector } from 'react-redux';
import {
  createPost,
  deletePost,
  fetchPosts,
  selectDeletingId,
  selectIsCreating,
  selectPosts,
  selectPostsError,
  selectPostsStatus,
  setSearch,
} from './features/posts/postsSlice';

// dispatch(fetchPosts(search))
// dispatch(createPost({ name, description }))
// dispatch(deletePost(id))
// dispatch(setSearch(search))
```

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
