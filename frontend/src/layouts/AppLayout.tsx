import {useState} from 'react'
import {Outlet} from 'react-router-dom'
import {Sidebar} from '../components/Sidebar'
import {Header} from '../components/Header'
export function AppLayout(){const[open,setOpen]=useState(false);return <div className="shell"><Sidebar open={open} onClose={()=>setOpen(false)}/><main><Header onMenu={()=>setOpen(true)}/><Outlet/><footer>© 2026 Plataforma de Vinculación · Prototipo inicial <span>Interfaz y datos demostrativos</span></footer></main></div>}
