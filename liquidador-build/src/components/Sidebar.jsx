import React from 'react'
import { NavLink } from 'react-router-dom'
const Sidebar = () => {
  const link = ({isActive}) => `block px-3 py-2 rounded hover:bg-cyan hover:text-white ${isActive?'bg-blue text-white':'text-gray-800'}`
  return (
    <nav className="w-52 bg-grayLight border-r border-gray p-4 space-y-1">
      <NavLink end to="/" className={link}>Dashboard</NavLink>
      <NavLink to="/ingestion" className={link}>Cargar</NavLink>
      <NavLink to="/reconciliation" className={link}>Conciliar</NavLink>
      <NavLink to="/exports" className={link}>Exportar</NavLink>
      <NavLink to="/reports" className={link}>Reportes</NavLink>
      <NavLink to="/audit" className={link}>Auditoría</NavLink>
    </nav>
  )
}
export default Sidebar
