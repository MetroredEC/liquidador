import React, {useState} from 'react'
import * as XLSX from 'xlsx'
import Papa from 'papaparse'
const UploadPage = () => {
  const [rows,setRows]=useState([])
  const [msg,setMsg]=useState('')
  async function handle(files){
    setMsg('Procesando…')
    let acc=[]
    for (const f of files){
      const ext=f.name.split('.').pop().toLowerCase()
      try{
        if(['xlsx','xls'].includes(ext)){
          const buf = await f.arrayBuffer()
          const wb = XLSX.read(buf,{type:'array'})
          const sh = wb.Sheets[wb.SheetNames[0]]
          acc = acc.concat(XLSX.utils.sheet_to_json(sh,{defval:''}))
        } else if(ext==='csv'){
          const txt = await f.text()
          const res = Papa.parse(txt,{header:true,skipEmptyLines:true})
          acc = acc.concat(res.data)
        } else {
          setMsg('Tipo no soportado: '+f.name)
        }
      }catch(e){ setMsg('Error: '+e.message) }
    }
    setRows(acc); setMsg('Listo.'); localStorage.setItem('metrored_ingestion',JSON.stringify(acc))
  }
  return (<div className="space-y-3">
    <h2 className="text-xl font-semibold text-blue">Carga</h2>
    <div className="p-6 border-2 border-dashed rounded cursor-pointer hover:bg-grayLight"
         onClick={()=>document.getElementById('f').click()}
         onDragOver={e=>e.preventDefault()}
         onDrop={e=>{e.preventDefault();handle(e.dataTransfer.files)}}>
      Arrastra Excel/CSV o haz clic para seleccionar
    </div>
    <input id="f" type="file" multiple className="hidden" onChange={e=>handle(e.target.files)}/>
    <div className="text-sm text-gray">{msg}</div>
    {rows.length>0 && <div className="overflow-auto"><table className="min-w-full">
      <thead><tr>{Object.keys(rows[0]).map(h=><th key={h} className="px-2 py-1 text-left border-b">{h}</th>)}</tr></thead>
      <tbody>{rows.slice(0,50).map((r,i)=>(<tr key={i}>{Object.keys(rows[0]).map(h=><td key={h} className="px-2 py-1 border-b">{String(r[h])}</td>)}</tr>))}</tbody>
    </table></div>}
  </div>)
}
export default UploadPage
