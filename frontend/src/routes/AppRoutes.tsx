import {Navigate,Route,Routes} from 'react-router-dom'
import {AppLayout} from '../layouts/AppLayout'
import {Dashboard} from '../pages/Dashboard'
import {ModulePage} from '../pages/ModulePage'
export function AppRoutes(){return <Routes><Route element={<AppLayout/>}><Route index element={<Dashboard/>}/>{['productos','compras','ventas','informes','negocio','perfil'].map(p=><Route key={p} path={p} element={<ModulePage/>}/>)}<Route path="*" element={<Navigate to="/" replace/>}/></Route></Routes>}
