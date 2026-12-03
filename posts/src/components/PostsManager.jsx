import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  clearError,
  createPost,
  deletePost,
  fetchPosts,
  selectDeletingId,
  selectIsCreating,
  selectPosts,
  selectPostsError,
  selectPostsStatus,
} from '../store/postsSlice';
import './PostsManager.css';

function PostsManager() {
  const dispatch = useDispatch();
  const posts = useSelector(selectPosts);
  const status = useSelector(selectPostsStatus);
  const error = useSelector(selectPostsError);
  const isCreating = useSelector(selectIsCreating);
  const deletingId = useSelector(selectDeletingId);
  const [filterInput, setFilterInput] = useState('');
  const [appliedFilter, setAppliedFilter] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [deletedPost, setDeletedPost] = useState(null);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const normalizedFilter = appliedFilter.toLowerCase();
  const visiblePosts = posts.filter((post) =>
    post.name.toLowerCase().includes(normalizedFilter),
  );

  function handleFilter(event) {
    event.preventDefault();
    dispatch(clearError());
    setAppliedFilter(filterInput.trim());
  }

  async function handleCreate(event) {
    event.preventDefault();
    dispatch(clearError());

    const action = await dispatch(
      createPost({
        name: name.trim(),
        description: description.trim(),
      }),
    );

    if (createPost.fulfilled.match(action)) {
      setName('');
      setDescription('');
    }
  }

  async function handleDelete(id) {
    dispatch(clearError());
    const post = posts.find((item) => item.id === id);
    const action = await dispatch(deletePost(id));

    if (deletePost.fulfilled.match(action) && post) {
      setDeletedPost(post);
    }
  }

  useEffect(() => {
    if (!deletedPost) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setDeletedPost(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [deletedPost]);

  return (
    <main className="posts-manager">
      <form className="posts-filter" onSubmit={handleFilter}>
        <input
          id="post-name-filter"
          type="search"
          placeholder="Filtro de nombre"
          value={filterInput}
          onChange={(event) => setFilterInput(event.target.value)}
        />
        <button className="button button--primary" type="submit">
          Buscar
        </button>
      </form>

      {error && (
        <div className="posts-error" role="alert">
          <span>{error}</span>
          <button
            className="posts-error__dismiss"
            type="button"
            aria-label="Cerrar mensaje"
            onClick={() => dispatch(clearError())}
          >
            ×
          </button>
        </div>
      )}

      <section className="posts-table-card" aria-label="Lista de posts">
        <div className="posts-table-scroll">
          <table className="posts-table">
            <thead>
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col">Descripción</th>
                <th scope="col">Acción</th>
              </tr>
            </thead>
            <tbody>
              {status === 'loading' && posts.length === 0 ? (
                <tr>
                  <td className="posts-table__message" colSpan="3">
                    Cargando posts…
                  </td>
                </tr>
              ) : visiblePosts.length === 0 ? (
                <tr>
                  <td className="posts-table__message" colSpan="3">
                    {appliedFilter
                      ? 'No hay posts que coincidan con ese nombre.'
                      : 'Todavía no hay posts.'}
                  </td>
                </tr>
              ) : (
                visiblePosts.map((post) => (
                  <tr key={post.id}>
                    <td className="posts-table__name">{post.name}</td>
                    <td>{post.description}</td>
                    <td>
                      <button
                        className="button button--delete"
                        type="button"
                        disabled={deletingId === post.id}
                        onClick={() => handleDelete(post.id)}
                      >
                        {deletingId === post.id ? 'Eliminando…' : 'Eliminar'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <form className="posts-create" onSubmit={handleCreate}>
        <div className="posts-create__field">
          <label htmlFor="post-name">Nombre</label>
          <input
            id="post-name"
            type="text"
            value={name}
            required
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="posts-create__field">
          <label htmlFor="post-description">Descripción</label>
          <input
            id="post-description"
            type="text"
            value={description}
            required
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>
        <button
          className="button button--primary"
          type="submit"
          disabled={!name.trim() || !description.trim() || isCreating}
        >
          {isCreating ? 'Creando…' : 'Crear'}
        </button>
      </form>

      {deletedPost && (
        <div className="posts-modal-backdrop">
          <section
            className="posts-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="deleted-post-title"
          >
            <h2 id="deleted-post-title">Post eliminado</h2>
            <dl className="posts-modal__details">
              <div>
                <dt>Nombre</dt>
                <dd>{deletedPost.name}</dd>
              </div>
              <div>
                <dt>Descripción</dt>
                <dd>{deletedPost.description}</dd>
              </div>
            </dl>
            <button
              className="button button--primary"
              type="button"
              autoFocus
              onClick={() => setDeletedPost(null)}
            >
              Cerrar
            </button>
          </section>
        </div>
      )}
    </main>
  );
}

export default PostsManager;
