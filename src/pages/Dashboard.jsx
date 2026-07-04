import { useQuery } from "@tanstack/react-query";
import { fetchCoins } from "../services/api";

import Loader from "../components/Loader";
import CoinCard from "../components/CoinCard";

function Dashboard() {
  const {
    data,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["coins"],
    queryFn: fetchCoins,
    staleTime: 300000,
  });

  if (isPending) return <Loader />;

  if (isError) return <h2>{error.message}</h2>;

  return (
    <div>
      <h1 className="title">Top Crypto currencies</h1>

      <div className="grid">
        {data.slice(0, 10).map((coin) => (
          <CoinCard key={coin.id} coin={coin} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;