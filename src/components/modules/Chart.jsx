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
    <div className="fixed top-0 left-0 size-full backdrop-blur-xs">
      <span
        className="inline-block text-2xl font-bold bg-[#cb1e1e] text-white size-9 text-center leading-8 roudned-md cursor-pointer mt-7  ml-7"
        onClick={() => setChart(null)}
      >
        x
      </span>
      <div className="w-200 m-auto p-5 mt-12.5 border-2 border-[#404042] rounded-xl bg-[#18181ce6]">
        <div className="flex text-center m-[0_10px_30px]">
          <img
            className="size-10 mr-5"
            src={chart.coin.image}
            alt={chart.coin.name}
          />
          <p className="text-2xl font-bold">{chart.coin.name}</p>
        </div>
        <div className="w-190 h-75">
          <ChartComponent data={convertData(chart, type)} type={type} />
        </div>
        <div onClick={typeHandler} className="mt-8 flex justify-center gap-15">
          <button
            className={`${type === "prices" ? "MySelected" : null} my-2.5 mx-5 bg-[#18181cdb] border border-[#3874ff] text-[#3874ff] text-lg py-1.5 px-2.5 rounded-md cursor-pointer `}
            type="button"
          >
            Prices
          </button>
          <button
            className={`${type === "market_caps" ? "MySelected" : null} my-2.5 mx-5 bg-[#18181cdb] border border-[#3874ff] text-[#3874ff] text-lg py-1.5 px-2.5 rounded-md cursor-pointer `}
            type="button"
          >
            Market Caps
          </button>
          <button
            className={`${type === "total_volumes" ? "MySelected" : null} my-2.5 mx-5 bg-[#18181cdb] border border-[#3874ff] text-[#3874ff] text-lg py-1.5 px-2.5 rounded-md cursor-pointer `}
            type="button"
          >
            Total Volumes
          </button>
        </div>

        <div className="flex justify-center gap-15 my-2.5">
          <div className="flex text-lg">
            <p className="mr-2 text-[#3874ff] font-bold">
              Prices :
              <span className="text-white">$ {chart.coin.current_price}</span>
            </p>
          </div>
          <div className="flex text-lg">
            <p className="mr-2 text-[#3874ff] font-bold">
              ATH : <span className="text-white">$ {chart.coin.ath}</span>
            </p>
          </div>
          <div className="flex text-lg">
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
