import React from "react";
import Navbar from "./Navbar";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-[#141414] min-h-screen text-white">
      <Navbar />
      <main className="pt-20 px-6">{children}</main>
    </div>
  );
};

export default Layout;
