import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { fetchCoinDetails } from "../services/api";
import Loader from "../components/Loader";

function CoinDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    data,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["coin", id],
    queryFn: () => fetchCoinDetails(id),

    staleTime: 300000,

    refetchInterval: 10000,
  });

  if (isPending) return <Loader />;

  if (isError) return <h2>{error.message}</h2>;

  return (
    <div className="details">

      <button
        className="backBtn"
        onClick={() => navigate("/")}
      >
        ← Back
      </button>

      <img
        src={data.image.large}
        width="120"
        alt={data.name}
      />

      <h1>{data.name}</h1>

      <h2>${data.market_data.current_price.usd}</h2>

      <p>
        <b>Market Cap :</b>{" "}
        ${data.market_data.market_cap.usd.toLocaleString()}
      </p>

      <p>
        <b>24H High :</b>{" "}
        ${data.market_data.high_24h.usd}
      </p>

      <p>
        <b>24H Low :</b>{" "}
        ${data.market_data.low_24h.usd}
      </p>

    </div>
  );
}

export default CoinDetails;