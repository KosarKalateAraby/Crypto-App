function Pagination({ page, setPage }) {
  const PreviousHandler = () => {
    if (page <= 1) return;
    setPage((page) => page - 1);
  };

  const NextHandler = () => {
    if (page >= 10) return;
    setPage((page) => page + 1);
  };
  return (
    <div className="flex items-center gap-4 mb-4 justify-center">
      <button
        onClick={PreviousHandler}
        className="bg-white p-1 text-black rounded-lg cursor-pointer"
      >
        Previous
      </button>
      <p
        className={` cursor-pointer ${page === 1 ? "text-blue-500" : ""}`}
        onClick={() => setPage(1)}
      >
        1
      </p>
      <p
        className={` cursor-pointer ${page === 2 ? "text-blue-500" : ""}`}
        onClick={() => setPage(2)}
      >
        2
      </p>
      {page > 2 && page < 9 && (
        <>
          <p>...</p>
          <p className="bg-blue-500 rounded-lg p-2">{page}</p>
        </>
      )}
      <p>...</p>
      <p
        className={` cursor-pointer ${page === 9 ? "text-blue-500" : ""}`}
        onClick={() => setPage(9)}
      >
        9
      </p>
      <p
        className={` cursor-pointer ${page === 10 ? "text-blue-500" : ""}`}
        onClick={() => setPage(10)}
      >
        10
      </p>
      <button
        onClick={NextHandler}
        className="bg-white p-1 text-black rounded-lg cursor-pointer"
      >
        next
      </button>
    </div>
  );
}

export default Pagination;
