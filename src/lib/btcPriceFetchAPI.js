// Public, no-auth price endpoint.
// Coingecko has rate limits; avoid polling too aggressively.
const COINGECKO_SIMPLE_PRICE_API =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=eur&include_24hr_change=true';

export const rateBTCtoEUR = () => {
  return fetch(COINGECKO_SIMPLE_PRICE_API)
    .then(res => res.json())
    .then(res => res && res.bitcoin ? res.bitcoin.eur : null);
};

export const changeBTCtoEUR24h = () => {
  return fetch(COINGECKO_SIMPLE_PRICE_API)
    .then(res => res.json())
    .then(res => res && res.bitcoin ? res.bitcoin.eur_24h_change : null);
};
