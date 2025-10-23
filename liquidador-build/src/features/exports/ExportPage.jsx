import React from 'react'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'
const ExportPage = () => {
  async function handleZip(){
    const rec = JSON.parse(localStorage.getItem('metrored_reconciliation')||'{}')
    const ok = rec.ok||[]
    const csv = ['Document No.,Posting Date,Amount,Description,External Doc No.']
      .concat(ok.map((r,i)=>[r.docRecap||('DOC-'+(i+1)), r.fechaRecap||'', r.netoPagar||0, JSON.stringify(r.concepto||''), r.docRecap||''].join(',')))
      .join('\n')
    const zip = new JSZip()
    zip.file('ArchivoBC.csv', csv)
    zip.file('Log.json', JSON.stringify({warnings:rec.warnings||[],errors:rec.errors||[]},null,2))
    const blob = await zip.generateAsync({type:'blob'})
    saveAs(blob,'export-liquidador.zip')
  }
  return (<div className="space-y-3">
    <h2 className="text-xl font-semibold text-blue">Exportar</h2>
    <button className="px-4 py-2 bg-blue text-white rounded" onClick={handleZip}>Descargar ZIP</button>
  </div>)
}
export default ExportPage
