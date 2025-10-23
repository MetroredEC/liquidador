import React from 'react'
const Navbar = () => (
  <header className="flex items-center justify-between px-4 h-14 bg-blue text-white shadow">
    <div className="flex items-center gap-2">
      <img src="./public/logo.png" alt="logo" className="h-8 w-8"/>
      <span className="font-semibold">Metrored Liquidador</span>
    </div>
  </header>
)
export default Navbar
