import { Routes, Route, Navigate } from 'react-router-dom'
import { ToastProvider } from './context/ToastContext.jsx'
import Landing from './pages/Landing.jsx'
import AppLayout from './pages/AppLayout.jsx'
import Reportes from './pages/Reportes.jsx'
import Directorio from './pages/Directorio.jsx'
import Foro from './pages/Foro.jsx'

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="reportes" replace />} />
          <Route path="reportes"  element={<Reportes />} />
          <Route path="directorio" element={<Directorio />} />
          <Route path="foro"      element={<Foro />} />
        </Route>
      </Routes>
    </ToastProvider>
  )
}
