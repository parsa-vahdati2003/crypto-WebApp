// local image import

import chartDown from "../../assets/chart-down.svg";
import chartUp from "../../assets/chart-up.svg";

// api
import { marketChart } from "../../services/cryptoApi.js";

// loading spinner spinner
import { RotatingLines } from "react-loader-spinner";

function TabelCoin({ coins, isLoading, currency, setChart }) {
  console.log(coins);

  return (
    <div className="flex justify-center mt-8 md:mt-12.5 mx-2 sm:mx-6 lg:mx-25 min-h-150 md:min-h-250 overflow-x-auto">
      {isLoading ? (
        <RotatingLines
          visible={true}
          height="96"
          width="96"
          color="grey"
          strokeWidth="5"
          animationDuration="0.75"
          ariaLabel="rotating-lines-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
      ) : (
        <table className="w-full min-w-150 border-collapse">
          <thead className="border-b-2 border-white">
            <tr>
              <th className="text-sm sm:text-base md:text-xl text-left py-3 md:py-4 px-2 md:px-0 whitespace-nowrap">Coin</th>
              <th className="text-sm sm:text-base md:text-xl text-left py-3 md:py-4 px-2 md:px-0 whitespace-nowrap">Name</th>
              <th className="text-sm sm:text-base md:text-xl text-left py-3 md:py-4 px-2 md:px-0 whitespace-nowrap">Price</th>
              <th className="text-sm sm:text-base md:text-xl text-left py-3 md:py-4 px-2 md:px-0 whitespace-nowrap">24h</th>
              <th className="text-sm sm:text-base md:text-xl text-left py-3 md:py-4 px-2 md:px-0 whitespace-nowrap">Total Volume</th>
              <th className="py-3 md:py-4 px-2 md:px-0"></th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin) => (
              // <tr key={coin.id}>
              //   <td>
              //     <div>
              //       <img className="size-10" src={coin.image} alt={coin.name} />
              //       <span>{coin.symbol.toUpperCase()}</span>
              //     </div>
              //   </td>
              //   <td>{coin.name}</td>$
              //   <td>{coin.current_price.toLocaleString()}</td>
              //   <td>{coin.price_change_percentage_24h.toFixed(2)}%</td>
              //   <td>{coin.total_volume.toLocaleString()}</td>
              //   <td>
              //     <img
              //       className="size-10"
              //       src={
              //         coin.price_change_percentage_24h > 0 ? chartUp : chartDown
              //       }
              //       alt="chart image"
              //     />
              //   </td>
              // </tr>
              <TabelRow
                coin={coin}
                key={coin.id}
                currency={currency}
                setChart={setChart}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TabelCoin;

const TabelRow = ({ coin, currency, setChart }) => {
  const {
    id,
    name,
    image,
    price_change_percentage_24h: price_change,
    current_price,
    symbol,
    total_volume,
  } = coin;
  // Handle chart of each coin  نمودار
  const showHandler = async () => {
    try {
      const res = await fetch(marketChart(id));
      const json = await res.json();
      // console.log(json);
      setChart({ ...json, coin: coin });
    } catch (error) {
      setChart(null);
    }
    // setChart(true);
  };
  // Handle null or undefined price changes
  const change = price_change ?? 0;
  return (
    <tr className="h-16 md:h-20 border-b border-[#22262e] font-semibold text-sm sm:text-base md:text-lg">
      <td className="px-2 md:px-0 whitespace-nowrap">
        <div
          onClick={showHandler}
          className="flex items-center cursor-pointer gap-2 sm:gap-4"
        >
          <img className="size-7 sm:size-9 md:size-10 shrink-0" src={image} alt={name} />
          <span className="font-semibold text-sm sm:text-base md:text-lg text-[#9fa6b7]">
            {symbol.toUpperCase()}
          </span>
        </div>
      </td>
      <td className="px-2 md:px-0 whitespace-nowrap">{name}</td>
      <td className="px-2 md:px-0 whitespace-nowrap">
        {currency === "usd" ? "$" : currency === "eur" ? "€" : "¥"}
        {current_price.toLocaleString()}
      </td>

      <td className={`px-2 md:px-0 whitespace-nowrap ${price_change > 0 ? "text-[#57bc7c]" : "text-[#d33636]"}`}>
        {change.toFixed(2)}%
      </td>
      <td className="px-2 md:px-0 whitespace-nowrap">{total_volume.toLocaleString()}</td>
      <td className="px-2 md:px-0 min-w-12">
        <img className="w-14 sm:w-auto" src={change > 0 ? chartUp : chartDown} alt="chart image" />
      </td>
    </tr>
  );
};
