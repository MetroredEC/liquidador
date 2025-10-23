import React, {useEffect, useState} from 'react'
const KPI = ({label,value}) => (
  <div className="p-4 rounded shadow bg-cyan text-white">
    <div className="text-sm uppercase">{label}</div>
    <div className="text-2xl font-semibold mt-1">{value}</div>
  </div>
)
const Dashboard = () => {
  const [m,setM]=useState({porcentaje:0,conciliado:0,pendientes:0,topCausa:'-'})
  useEffect(()=>{
    const s = JSON.parse(localStorage.getItem('metrored_summary')||'null')
    if(s) setM(s)
  },[])
  return (<div className="space-y-4">
    <h2 className="text-xl font-semibold text-blue">Dashboard</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <KPI label="% Conciliado" value={`${m.porcentaje}%`} />
      <KPI label="$ Conciliado" value={`$${m.conciliado?.toFixed?.(2)??m.conciliado}`} />
      <KPI label="Pendientes >48h" value={m.pendientes} />
      <KPI label="Top causa" value={m.topCausa} />
    </div>
  </div>)
}
export default Dashboard
