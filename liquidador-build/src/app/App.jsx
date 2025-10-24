import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Dashboard from '../features/Dashboard'
import UploadPage from '../features/ingestion/UploadPage'
import ReconcilePage from '../features/reconcile/ReconcilePage'
import ExportPage from '../features/exports/ExportPage'
import ReportsPage from '../features/reports/ReportsPage'
import AuditPage from '../features/audit/AuditPage'
import NotFound from '../components/NotFound'

const App = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-auto p-4 bg-white">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/ingestion" element={<UploadPage />} />
            <Route path="/reconciliation" element={<ReconcilePage />} />
            <Route path="/exports" element={<ExportPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/audit" element={<AuditPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
export default App
