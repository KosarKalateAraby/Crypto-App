const BASE_URL = "https://api.coingecko.com/api/v3";
const API_KEY = "CG-h9KP3ZmUhA64sjsDcJgHSUco";

const getCoinsList = (page, currency) =>
  `${BASE_URL}/coins/markets?vs_currency=${currency}&per_page=20&page=${page}&x_cg_demo_api_key=${API_KEY}`;

const searchCoins = (query) =>
  `${BASE_URL}/search?query=${query}&x-cg-pro-api-key=${API_KEY}`;

const marketChart = (id) =>
  `${BASE_URL}/coins/${id}/market_chart?vs_currency=usd&days=7`;

export { getCoinsList, searchCoins, marketChart };
