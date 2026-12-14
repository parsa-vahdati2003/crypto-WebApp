import { useEffect, useState } from "react";
import { RotatingLines } from "react-loader-spinner";

import { searchCoin } from "../../services/cryptoApi";

function Search({ currency, setCurrency }) {
  const [search, setSearch] = useState("");
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    setCoins([]);
    if (!search) {
      setIsLoading(false);
      return;
    }
    const searchFn = async () => {
      try {
        const res = await fetch(searchCoin(search), {
          signal: controller.signal,
        });
        const json = await res.json();
        console.log(json);
        if (json.coins) {
          setIsLoading(false);
          setCoins(json.coins);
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
    searchFn();

    // add cleanUp funtion
    return () => controller.abort();
  }, [search]);
  return (
    // className="px-2 border-2 border-blue-950 rounded-md text-white"
    <div className="relative mt-12.5">
      <input
        className=" w-75 h-12.5 p-2.5 text-lg text-white bg-[#23242e] border-none rounded-md ml-25 mr-5"
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select
        className="focus:outline-none bg-[#23242e] h-12.5 border-none rounded-md text-white px-2.5"
        name=""
        id=""
        onChange={(e) => setCurrency(e.target.value)}
      >
        <option className="text-white bg-black" value="usd">
          USD
        </option>
        <option className="text-white bg-black" value="eur">
          EUR
        </option>
        <option className="text-white bg-black" value="jpy">
          JPY
        </option>
      </select>
      {(!!coins.length || isLoading) && (
        <div className="[&::-webkit-scrollbar]:w-0 [&::-webkit-scrollbar]:bg-transparent absolute text-center left-25 top-16.5 w-75 h-100 rounded-md overflow-y-scroll bg-[#18181c] border-2 border-solid border-[#22262e] p-5">
          {isLoading && (
            <RotatingLines
              width="50px"
              height="50px"
              strokeColor="#3874ff"
              strokeWidth="2"
            />
          )}
          <ul>
            {coins.map((coin) => {
              return (
                <li
                  className="flex gap-2 mb-4 pb-2 border-b-2 border-solid border-[#22262e]"
                  key={coin.id}
                >
                  <img className="size-7" src={coin.thumb} alt={coin.name} />
                  <p>{coin.name}</p>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Search;
