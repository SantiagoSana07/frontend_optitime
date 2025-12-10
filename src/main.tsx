import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// Router
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Componentes
import Login from './pages/login/login'
import Dashboard from './pages/dashboard/dashboard'

//import de las páginas
import Home from './components/home/home'
import { ConfigUsers } from './components/users/users'
import { ConfigCategories } from './components/categories/categories'
import { ConfigTasks } from './components/task/task'
import { ConfigDailyJournals } from './components/daily-task/daily-task'
import { ConfigWeeklyReports } from './components/weekly-reports/weekly-reports'
import { ConfigExceptions } from './components/exeptions/exeptions'

import { SidebarProvider } from './components/ui/sidebar'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SidebarProvider>
      <BrowserRouter>
        <Routes>

          {/* Login sin layout */}
          <Route path="/" element={<Login />} />

          {/* Dashboard con layout (se incluye en la página) */}
          <Route path="/inicio" element={<Home />} />

          <Route path="/categorias/Inicio" element={<ConfigCategories />} />

          <Route path="/tareas/inicio" element={<ConfigTasks />} />

          <Route path="/rutina-diaria/inicio" element={<ConfigDailyJournals />} />

          <Route path="/reporte-semanal/inicio" element={<ConfigWeeklyReports />} />

          <Route path="/excepciones/inicio" element={<ConfigExceptions />} />

          <Route path="/usuarios/inicio" element={<ConfigUsers />} />

        </Routes>
      </BrowserRouter>
    </SidebarProvider>

  </StrictMode>,
)

