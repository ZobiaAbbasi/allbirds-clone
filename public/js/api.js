// public/js/api.js
const API_BASE_URL = "http://localhost:5000/api";

/**
 * Fetch products from MongoDB backend (GET /api/products)
 * Supports both direct array responses and { data: [...] } / { products: [...] } shapes.
 */
async function fetchProducts() {
  const response = await fetch(`${API_BASE_URL}/products`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products (${response.status})`);
  }

  const payload = await response.json();

  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.products)) return payload.products;

  return [];
}

/**
 * Sync cart item or checkout payload with backend (POST /api/cart)
 */
async function sendCartToBackend(cartPayload) {
  const response = await fetch(`${API_BASE_URL}/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(cartPayload)
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Failed to sync cart (${response.status})`);
  }

  return data;
}

/**
 * Subscribe email to newsletter (POST /api/newsletter/subscribe)
 */
async function subscribeNewsletterBackend(email) {
  const response = await fetch(`${API_BASE_URL}/newsletter/subscribe`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email })
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Newsletter subscription failed (${response.status})`);
  }

  return data;
}