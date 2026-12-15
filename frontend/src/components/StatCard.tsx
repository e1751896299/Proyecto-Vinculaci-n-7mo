import {ArrowUpRight,Boxes,ShoppingBag,ShoppingCart,TriangleAlert} from 'lucide-react'
const icons={sales:ShoppingBag,purchases:ShoppingCart,products:Boxes,warning:TriangleAlert}
export function StatCard({item}:{item:typeof import('../data/demo').stats[number]}){const Icon=icons[item.icon as keyof typeof icons];return <article className="stat"><div className={`staticon ${item.tone}`}><Icon size={19}/></div><span>{item.label}</span><div className="statvalue"><b>{item.value}</b></div><em>{item.delta.includes('%')&&<ArrowUpRight size={12}/>} {item.delta}</em></article>}
