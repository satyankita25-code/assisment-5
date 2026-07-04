export const fetchCoins = async () => {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
  );

  if (!res.ok) {
    throw new Error("Failed to fetch coins");
  }

  return res.json();
};

export const fetchCoinDetails = async (id) => {
  const res = await fetch(
    `https://api.coingecko.com/api/v3/coins/${id}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch coin details");
  }

  return res.json();
};