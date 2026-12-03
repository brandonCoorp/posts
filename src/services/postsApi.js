const API_BASE_URL = (
  import.meta.env.VITE_API_URL
).replace(/\/$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;

    try {
      const body = await response.json();

      if (Array.isArray(body?.message) && body.message.length > 0) {
        message = body.message.join(', ');
      } else if (typeof body?.message === 'string' && body.message) {
        message = body.message;
      }
    } catch {
      
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const postsApi = {
  list(search = '') {
    const params = new URLSearchParams();
    const term = search.trim();

    if (term) {
      params.set('search', term);
    }

    const query = params.toString();

    return request(`/posts${query ? `?${query}` : ''}`).then((data) => data.posts ?? []);
  },

  create({ name, description }) {
    return request('/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, description }),
    });
  },

  remove(id) {
    return request(`/posts/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },
};
