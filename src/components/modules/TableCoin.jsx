import React from "react";
import chartUp from "../../assets/chart-up.svg";
import chartDown from "../../assets/chart-down.svg";
import { RotatingLines } from "react-loader-spinner";
import { marketChart } from "../../services/CryptoApi";
function TableCoin({ coins, isLoading, currency, setChart, symbols }) {
  return (
    <div className="flex items-center justify-center min-h-screen ">
      {isLoading ? (
        <RotatingLines strokeColor="#3874ff" strokeWidth="2" />
      ) : (
        <table className="p-8 border-collapse m-auto w-3/4 mt-13 mb-13">
          <thead className="border-b-2">
            <tr className="font-semibold text-xl">
              <td className="p-4">Coin</td>
              <td className="p-4">Name</td>
              <td className="p-4">Price</td>
              <td className="p-4">24h</td>
              <td className="p-4">Total Volume</td>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin) => (
              <TableRow
                coin={coin}
                key={coin.id}
                currency={currency}
                setChart={setChart}
                symbols={symbols}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TableCoin;

const TableRow = ({ currency, setChart, coin, symbols }) => {
  console.log(symbols);
  const {
    id,
    image,
    name,
    symbol,
    current_price,
    market_cap_change_percentage_24h: price_change,
    total_volume,
  } = coin;

  const showChartHandler = async () => {
    try {
      const res = await fetch(marketChart(id));
      const json = await res.json();
      setChart({ ...json, coin });
    } catch {
      setChart(null);
    }
  };
  return (
    <tr key={id} className="p-2.5 border-b border-[#22262e]">
      <td className="p-4">
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={showChartHandler}
        >
          <img className="w-9" src={image} alt="" />
          <p>{symbol.toUpperCase()}</p>
        </div>
      </td>
      <td className="p-4">{name}</td>
      <td className="p-4">
        {symbols[currency]}
        {current_price.toLocaleString()}
      </td>
      <td
        className={`p-4 font-medium ${
          price_change > 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {price_change && price_change.toFixed(2)}
      </td>
      <td className="p-4">{total_volume && total_volume.toLocaleString()}</td>
      <td className="p-4">
        <img src={price_change > 0 ? chartUp : chartDown} alt={name} />
      </td>
    </tr>
  );
};
