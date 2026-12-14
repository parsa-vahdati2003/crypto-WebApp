import { FaGithub } from "react-icons/fa";
import { FaCoins } from "react-icons/fa6";

function Layout({ children }) {
  return (
    <>
      {/* Header */}
      <header className="flex flex-wrap justify-between items-center gap-4 mt-4 sm:mt-5 mb-8 sm:mb-12 pb-4 sm:pb-5 border-b border-[#22262e]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-xl bg-[#3874ff]">
            <FaCoins className="text-white text-xl sm:text-2xl" />
          </div>

          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-wide">
              Crypto Tracker
            </h1>
            <p className="text-xs text-[#9fa6b7]">
              Cryptocurrency Market
            </p>
          </div>
        </div>

        <a
          href="YOUR_GITHUB_REPOSITORY_URL"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg border border-[#303746] text-[#9fa6b7] hover:text-white hover:border-[#3874ff] transition-all duration-300"
        >
          <FaGithub className="text-lg sm:text-xl" />
          <span className="text-xs sm:text-sm font-medium">Repository</span>
        </a>
      </header>

      {/* Main Content */}
      {children}

      {/* Footer */}
      <footer className="mt-12 sm:mt-16 pt-6 pb-4 border-t border-[#22262e] flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <p className="text-sm text-[#747d90]">
          © 2026 Crypto Tracker. All rights reserved.
        </p>

        <a
          href="YOUR_GITHUB_REPOSITORY_URL"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-[#9fa6b7] hover:text-[#3874ff] transition-colors duration-300"
        >
          <FaGithub className="text-lg" />
          View Source Code
        </a>
      </footer>
    </>
  );
}

export default Layout;