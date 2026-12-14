// Framer Motion: Add smooth enter and exit animations to React components.
import { AnimatePresence, motion } from "framer-motion";

function Pagination({ page, setPage }) {
  const previousHandler = () => {
    if (page <= 1) return;
    setPage((page) => page - 1);
  };

  const nextHandler = () => {
    if (page >= 10) return;
    setPage((page) => page + 1);
  };

  return (
    <div className="w-100 flex justify-between items-center m-auto mb-25 mt-10 ">
      <button
        onClick={previousHandler}
        className={`w-20 bg-[#3874ff] text-white border-none px-2.5 py-1.25 rounded-md text-base cursor-pointer ${page === 1 ? "opacity-30" : null}`}
        type="button"
      >
        Previous
      </button>
      <p
        className={`w-6 grid place-content-center bg-[#3874ff] text-center  border-none px-2.5 py-1.25 rounded-md text-base cursor-pointer ${page === 1 ? "text-red-600" : "text-inherit"}`}
      >
        1
      </p>
      <p
        className={`w-6 grid place-content-center bg-[#3874ff] text-center  border-none px-2.5 py-1.25 rounded-md text-base cursor-pointer ${page === 2 ? "text-red-600" : "text-inherit"}`}
      >
        2
      </p>

      <AnimatePresence>
        {page > 2 && page < 9 && (
          <motion.div
            key="current-page"
            initial={{ opacity: 0, y: 1 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -2 }}
            transition={{ duration: 0.3 }}
            className="flex   gap-2"
          >
            <span>...</span>
            <p
              className={`w-6 grid place-content-center bg-[#3874ff] text-center  border-none px-2.5 py-1.25 rounded-md text-base cursor-pointer text-red-600`}
            >
              {page}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      <span>...</span>

      <p
        className={`w-6 grid place-content-center bg-[#3874ff] text-center text-white border-none px-2.5 py-1.25 rounded-md text-base cursor-pointer ${page === 9 ? "text-red-600" : "text-inherit"}`}
      >
        9
      </p>
      <p
        className={`w-6 grid place-content-center bg-[#3874ff] text-center text-white border-none px-2.5 py-1.25 rounded-md text-base cursor-pointer ${page == 10 ? "text-red-600" : "text-inherit"}`}
      >
        10
      </p>
      <button
        onClick={nextHandler}
        className={`w-20 bg-[#3874ff] text-white border-none px-2.5 py-1.25 rounded-md text-base cursor-pointer ${
          page === 10 ? "opacity-30" : null
        }`}
        type="button"
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
