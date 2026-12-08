import { useState } from "react";
import { convertData } from "../../helpers/ConvertData";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function Chart({ chart, setChart, currency, setCurrency, symbols }) {
  const [type, setType] = useState("prices");

  const typeHandler = (event) => {
    const type = event.target.innerText.toLowerCase().replace(" ", "_");
    setType(type);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full backdrop-blur-sm">
      <button
        onClick={() => setChart(null)}
        className="inline-block bg-red-900 p-2 cursor-pointer mt-8 ml-8 rounded-sm"
      >
        X
      </button>
      <div className="w-[800px] m-auto p-5 mt-12 bg-[#18181ce6] border-2 border-[#404042] rounded-2xl ">
        <div className="flex items-center gap-2.5 mb-8">
          <img
            className="w-10 h-10"
            src={chart.coin.image}
            alt={chart.coin.name}
          />
          <p className="font-bold text-2xl">{chart.coin.name}</p>
        </div>
        <div className="w-[760px] h-[300px]">
          <ChartComponent data={convertData(chart, type)} type={type} />
        </div>
        <div className="mt-7 flex items-center gap-4" onClick={typeHandler}>
          <button
            className={`mb-5 border bg-[#18181ce6] border-[#3874ff] text-[#3874ff] text-md px-1.5 py-1 rounded-md cursor-pointer ${type === "prices" ? "selected" : null}`}
          >
            Prices
          </button>
          <button
            className={`mb-5 border bg-[#18181ce6] border-[#3874ff] text-[#3874ff] text-md px-1.5 py-1 rounded-md cursor-pointer ${type === "market_caps" ? "selected" : null}`}
          >
            Market Caps
          </button>
          <button
            className={`mb-5 border bg-[#18181ce6] border-[#3874ff] text-[#3874ff] text-md px-1.5 py-1 rounded-md cursor-pointer ${type === "total_volumes" ? "selected" : null}`}
          >
            Total Volumes
          </button>
        </div>
        <div className="flex justify-between">
          <div className="flex gap-2">
            <p className="text-[#3874ff] font-semibold">Prices:</p>
            <span>
              {symbols[currency]}
              {chart.coin.current_price}
            </span>
          </div>
          <div className="flex gap-2">
            <p className="text-[#3874ff] font-semibold">ATH:</p>
            <span>
              {symbols[currency]}
              {chart.coin.ath}
            </span>
          </div>
          <div className="flex gap-2">
            <p className="text-[#3874ff] font-semibold">Market Caps:</p>
            <span>
              {symbols[currency]}
              {chart.coin.market_cap}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chart;

const ChartComponent = ({ data, type }) => {
  //for formatting market_cap => Its a long number
  const formatNumber = (value) =>
    new Intl.NumberFormat("en", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart width={400} height={400} data={data}>
        <Line type="monotone" dataKey={type} stroke="#3874ff" strokeWidth={2} />
        <CartesianGrid stroke="#404042" />
        <YAxis
          dataKey={type}
          domain={["auto", "auto"]}
          tickFormatter={(value) => formatNumber(value)}
        />
        <XAxis dataKey="date" hide />
        <Legend />
        <Tooltip formatter={(value) => formatNumber(value)} />
      </LineChart>
    </ResponsiveContainer>
  );
};
