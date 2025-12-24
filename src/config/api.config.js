// API base URL for the backend.
// Configure via Cloudflare Pages env var: REACT_APP_API_BASE_URL
// Example: https://your-backend.onrender.com
const BASE_URL = (process.env.REACT_APP_API_BASE_URL || '').replace(/\/$/, '');

export {
  BASE_URL
}
