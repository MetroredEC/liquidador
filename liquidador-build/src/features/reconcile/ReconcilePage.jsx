import React,{useEffect,useState} from 'react'
const ReconcilePage = () => {
  const [res,setRes]=useState({ok:[],warnings:[],errors:[]})
  useEffect(()=>{
    const raw = JSON.parse(localStorage.getItem('metrored_ingestion')||'[]')
    const ok=[],wr=[],er=[]
    for(const r of raw){
      if(r.valorBruto!=null && r.comision!=null && r.ivaRetenido!=null && r.irfRetenido!=null && r.netoPagar!=null){
        const exp=(+r.valorBruto)-(+r.comision)-(+r.ivaRetenido)-(+r.irfRetenido)
        const diff=Math.abs(exp-(+r.netoPagar))
        if(diff<=0.02) ok.push({...r,diff}); else er.push({...r,diff,detail:'Neto no cuadra'})
      } else { wr.push({...r,detail:'Campos incompletos'}) }
    }
    setRes({ok, warnings:wr, errors:er})
    const total=raw.length||1
    const summary={porcentaje:Math.round((ok.length/total)*100),conciliado:ok.reduce((a,c)=>a+(+c.netoPagar||0),0),pendientes:wr.length+er.length,topCausa:er.length?'Neto no cuadra':(wr.length?'Campos incompletos':'-')}
    localStorage.setItem('metrored_summary',JSON.stringify(summary))
    localStorage.setItem('metrored_reconciliation',JSON.stringify({ok, warnings:wr, errors:er}))
  },[])
  const Tab = ({title,data}) => (<div className="mb-4"><h3 className="font-semibold text-blue mb-2">{title} ({data.length})</h3>{data.length?(
    <div className="overflow-auto"><table className="min-w-full"><thead><tr>{Object.keys(data[0]).map(h=><th key={h} className="px-2 py-1 text-left border-b">{h}</th>)}</tr></thead><tbody>{data.slice(0,100).map((r,i)=>(<tr key={i}>{Object.keys(data[0]).map(h=><td key={h} className="px-2 py-1 border-b">{String(r[h])}</td>)}</tr>))}</tbody></table></div>
  ):<div className="text-gray">Sin registros</div>}</div>)
  return (<div className="space-y-4">
    <h2 className="text-xl font-semibold text-blue">Conciliación</h2>
    <Tab title="OK" data={res.ok}/>
    <Tab title="Advertencias" data={res.warnings}/>
    <Tab title="Errores" data={res.errors}/>
  </div>)
}
export default ReconcilePage
