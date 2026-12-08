import React, { useEffect, useState } from "react";
import { searchCoins } from "../../services/CryptoApi";
import { RotatingLines } from "react-loader-spinner";

function Search({ currency, setCurrency }) {
  const [text, setText] = useState("");
  const [coin, setCoin] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!text) {
      setCoin([]);
      setIsLoading(false);
      return;
    }
    const controller = new AbortController();
    const search = async () => {
      try {
        const res = await fetch(searchCoins(text), {
          signal: controller.signal,
        });
        const json = await res.json();
        if (json.coins) {
          setCoin(json.coins);
          setIsLoading(false);
        } else {
          alert(json.status.error_message);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          alert(error.message);
        }
      }
    };

    setIsLoading(true);
    search();
    console.log(coin);

    return () => controller.abort();
  }, [text]);
  return (
    <div className="flex items-center gap-2.5 justify-center mt-4">
      <div className="relative w-1/4">
        <input
          type="text"
          placeholder="Search"
          className="p-2.5 text-white border border-gray-700 rounded-lg active::border-none w-full "
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {(!!coin.length || isLoading) && (
          <div className="absolute top-14 left-0 p-2.5 text-left w-[300px] h-[400px] rounded-md overflow-y-scroll scrollbar-none bg-[#18181c] border-2 border-[#22262e]">
            {isLoading && (
              <div className="absolute left-1/2 -translate-x-1/2 top-20">
                <RotatingLines
                  width="70px"
                  height="70px"
                  strokeColor="#3874ff"
                  strokeWidth="2"
                />
              </div>
            )}
            <ul className="border-collapse">
              {coin.map((coin) => (
                <li
                  key={coin.id}
                  className="flex items-center justify-between p-2.5 border-b-2 border-[#2a2f38] last:border-none"
                >
                  <p>{coin.name}</p>
                  <img src={coin.thumb} alt={coin.name} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <select
        className="p-2.5 bg-[#131315] cursor-pointer"
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      >
        <option value="usd">USD</option>
        <option value="eur">EUR</option>
        <option value="jpy">JPY</option>
      </select>
    </div>
  );
}

export default Search;
