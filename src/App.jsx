import HomePage from "./components/templates/HomePage.jsx";
import Layout from "./layout/Layout.jsx";

function App() {
  return (
    <Layout>
      <HomePage />
    </Layout>
    //salam
  );
}

export default App;

// api key
// CG-GfES2MYAEBPWjHrTVnsVUSHT
//
// https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd&ids=bitcoin&x_cg_demo_api_key=CG-GfES2MYAEBPWjHrTVnsVUSHT
//
// https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1
//
// my url with key
// https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&x_cg_demo_api_key=CG-GfES2MYAEBPWjHrTVnsVUSHT
