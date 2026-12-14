# ₿ Crypto Tracker

A modern and responsive cryptocurrency tracking web application built with React and Vite. Track cryptocurrency prices, explore market data, search for coins, and visualize market trends with interactive charts.


## 🌐 Deployment

you can see my web site on :

- [You can see my website here](https://crypto-web-app-rouge.vercel.app)

## ✨ Features

- **Live Cryptocurrency Data:** Fetch real-time market information from the CoinGecko API.
- **Cryptocurrency Overview:** Display coin names, symbols, current prices, 24-hour price changes, and trading volumes.
- **Search Functionality:** Search for cryptocurrencies by name.
- **Currency Selection:** Switch between USD, EUR, and JPY.
- **Interactive Charts:** View 7-day cryptocurrency market trends.
- **Multiple Chart Types:** Visualize prices, market capitalization, and total trading volume.
- **Pagination:** Browse through multiple pages of cryptocurrency listings.
- **Loading States:** Display loading animations while fetching data.
- **Responsive UI:** A clean interface with a modern dark theme.
- **Smooth Animations:** Enhanced interactions using Framer Motion.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI development |
| Vite 7 | Development server and build tool |
| Tailwind CSS 4 | Styling and responsive design |
| Framer Motion | Animations |
| Recharts | Interactive charts |
| React Icons | Icons |
| React Loader Spinner | Loading animations |
| CoinGecko API | Cryptocurrency market data |

## 🚀 Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/parsa-vahdati2003/crypto-WebApp.git
```

2. Navigate to the project directory:

```bash
cd crypto-WebApp
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal (usually `http://localhost:5173`).



## 📊 API

This project uses the [CoinGecko API](https://www.coingecko.com/en/api) to retrieve cryptocurrency market information.

The application uses endpoints for:

- Cryptocurrency market listings
- Cryptocurrency search
- Historical market chart data

API availability and rate limits depend on the CoinGecko API plan.

## 📁 Project Structure

```text
crypto-WebApp/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── modules/
│   │   └── templates/
│   ├── helpers/
│   ├── layout/
│   ├── services/
│   │   └── cryptoApi.js
│   ├── App.jsx
│   ├── main.jsx
│   └── global.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```




Build the project before deployment:

```bash
npm run build
```

The production files will be generated in the `dist/` directory.

## 👨‍💻 Author

**Parsa Vahdati**

- GitHub: [@parsa-vahdati2003](https://github.com/parsa-vahdati2003)

## 📄 License

This project is open-source and available for learning and educational purposes.
