import { useState } from "react";
import { convertData } from "../../helpers/convertData";

//library
import {
  ResponsiveContainer,
  Line,
  YAxis,
  XAxis,
  CartesianGrid,
  LineChart,
  Legend,
} from "recharts";

function Chart({ chart, setChart }) {
  // console.log(chart);
  const [type, setType] = useState("prices");
  console.log(convertData(chart, type));

  const typeHandler = (event) => {
    // console.log(event.target.tagName);
    if (event.target.tagName === "BUTTON") {
      const type = event.target.innerText.toLowerCase().replace(" ", "_");
      // console.log(type);
      setType(type);
    }
  };

  return (
    <div className="fixed top-0 left-0 z-50 size-full backdrop-blur-xs overflow-y-auto p-3 sm:p-4">
      <span
        className="inline-block text-2xl font-bold bg-[#cb1e1e] text-white size-9 text-center leading-8 rounded-md cursor-pointer mt-2 sm:mt-7 ml-2 sm:ml-7"
        onClick={() => setChart(null)}
      >
        x
      </span>
      <div className="w-full max-w-200 m-auto p-4 sm:p-5 mt-4 sm:mt-12.5 border-2 border-[#404042] rounded-xl bg-[#18181ce6]">
        <div className="flex items-center text-center mb-5 sm:mb-7.5 mx-1 sm:mx-2.5">
          <img
            className="size-8 sm:size-10 mr-3 sm:mr-5"
            src={chart.coin.image}
            alt={chart.coin.name}
          />
          <p className="text-xl sm:text-2xl font-bold">{chart.coin.name}</p>
        </div>
        <div className="w-full h-56 sm:h-75">
          <ChartComponent data={convertData(chart, type)} type={type} />
        </div>
        <div onClick={typeHandler} className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2 sm:gap-6 md:gap-15">
          <button
            className={`${type === "prices" ? "MySelected" : null} my-1 sm:my-2.5 mx-1 sm:mx-5 bg-[#18181cdb] border border-[#3874ff] text-[#3874ff] text-sm sm:text-lg py-1 sm:py-1.5 px-2.5 rounded-md cursor-pointer `}
            type="button"
          >
            Prices
          </button>
          <button
            className={`${type === "market_caps" ? "MySelected" : null} my-1 sm:my-2.5 mx-1 sm:mx-5 bg-[#18181cdb] border border-[#3874ff] text-[#3874ff] text-sm sm:text-lg py-1 sm:py-1.5 px-2.5 rounded-md cursor-pointer `}
            type="button"
          >
            Market Caps
          </button>
          <button
            className={`${type === "total_volumes" ? "MySelected" : null} my-1 sm:my-2.5 mx-1 sm:mx-5 bg-[#18181cdb] border border-[#3874ff] text-[#3874ff] text-sm sm:text-lg py-1 sm:py-1.5 px-2.5 rounded-md cursor-pointer `}
            type="button"
          >
            Total Volumes
          </button>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 sm:gap-8 md:gap-15 my-3 sm:my-2.5">
          <div className="flex text-sm sm:text-base md:text-lg">
            <p className="mr-2 text-[#3874ff] font-bold">
              Prices :
              <span className="text-white">$ {chart.coin.current_price}</span>
            </p>
          </div>
          <div className="flex text-sm sm:text-base md:text-lg">
            <p className="mr-2 text-[#3874ff] font-bold">
              ATH : <span className="text-white">$ {chart.coin.ath}</span>
            </p>
          </div>
          <div className="flex text-sm sm:text-base md:text-lg">
            <p className="mr-2 text-[#3874ff] font-bold">
              Market Cap :
              <span className="text-white"> {chart.coin.market_cap}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chart;

const ChartComponent = ({ data, type }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart width={400} height={400} data={data}>
        <Line
          type="monotone"
          dataKey={type}
          stroke="#3874ff"
          strokeWidth="2px"
        ></Line>
        <CartesianGrid stroke="#404042" />
        <YAxis dataKey={type} domain={["auto", "auto"]} />
        <XAxis
          dataKey="date"
          tickFormatter={(value) => new Date(value).toLocaleDateString("en-US")}
        />
        <Legend />
      </LineChart>
    </ResponsiveContainer>
  );
};
