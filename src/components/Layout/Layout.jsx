import React from "react";

function Layout({ children }) {
  return (
    <>
      <header className="p-5 flex items-center justify-between bg-blue-500 rounded-xl">
        <p className="font-bold text-2xl">Crypto App</p>
        <p className="font-light">
          <span className="font-semibold">BotoStart</span> | React.js Full
          Course
        </p>
      </header>
      {children}
      <footer className="p-5 flex items-center justify-between bg-blue-500 rounded-xl">
        <p className="font-light">Made by Kosar with ❤</p>
      </footer>
    </>
  );
}

export default Layout;
