const BASE_URL = 'https://fakestoreapi.com';

async function request(path, signal) {
  const response = await fetch(`${BASE_URL}${path}`, { signal });
  if (!response.ok) throw new Error(`The store service returned ${response.status}. Please try again.`);
  return response.json();
}

export const getProducts = (signal) => request('/products', signal);
export const getProduct = (id, signal) => request(`/products/${id}`, signal);
export const getCategories = (signal) => request('/products/categories', signal);