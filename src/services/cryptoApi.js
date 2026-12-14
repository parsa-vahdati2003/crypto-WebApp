const baseUrl = "https://api.coingecko.com/api/v3";
const apiKey = "CG-GfES2MYAEBPWjHrTVnsVUSHT";

const getCoinList = (page, currency) => {
  return `${baseUrl}/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=20&page=${page}&x_cg_demo_api_key=${apiKey}`;
};

const searchCoin = (query) =>
  `${baseUrl}/search?query=${query}&x_cg_demo_api_key=${apiKey}`;

const marketChart = (coin) =>
  `${baseUrl}/coins/${coin}/market_chart?vs_currency=usd&days=7`;

export { getCoinList, searchCoin, marketChart };
