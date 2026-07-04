import { Link } from "react-router-dom";

function CoinCard({ coin }) {
  return (
    <div className="card">
      <img src={coin.image} alt={coin.name} />

      <h3>{coin.name}</h3>

      <p>{coin.symbol.toUpperCase()}</p>

      <h2>${coin.current_price}</h2>

      <Link to={`/coin/${coin.id}`} className="btn">
        View Details
      </Link>
    </div>
  );
}

export default CoinCard;