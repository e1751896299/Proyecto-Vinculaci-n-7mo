export type BusinessRecord={name:string;detail:string;amount:string;date:string;status:string}
export const business={name:'Panadería La Espiga',category:'Panadería · Negocio de muestra'}
export const stats=[{label:'Ventas del mes',value:'$1.240,00',delta:'+12,5%',icon:'sales',tone:'blue'},{label:'Compras del mes',value:'$680,00',delta:'+8,2%',icon:'purchases',tone:'violet'},{label:'Productos activos',value:'38',delta:'En catálogo',icon:'products',tone:'green'},{label:'Stock bajo',value:'3',delta:'Revisar existencias',icon:'warning',tone:'amber'}]
export const demoProducts:BusinessRecord[]=[
{name:'Harina de trigo',detail:'Materia prima · kg · Existencia: 8 kg',amount:'$0,85 / kg',date:'Actualizado 12 oct',status:'Stock bajo'},
{name:'Pan de yuca',detail:'Producto terminado · unidad · Existencia: 42',amount:'$0,50 / unidad',date:'Actualizado 12 oct',status:'Disponible'},
{name:'Queso fresco',detail:'Materia prima · kg · Existencia: 6 kg',amount:'$3,20 / kg',date:'Actualizado 11 oct',status:'Disponible'},
{name:'Levadura seca',detail:'Materia prima · kg · Existencia: 2 kg',amount:'$4,50 / kg',date:'Actualizado 10 oct',status:'Stock bajo'}]
export const demoSales:BusinessRecord[]=[
{name:'Venta de mostrador',detail:'3 productos · 5 unidades',amount:'$18,50',date:'Hoy · 10:42',status:'Registrada'},
{name:'Venta de mostrador',detail:'2 productos · 3 unidades',amount:'$12,00',date:'Hoy · 09:18',status:'Registrada'},
{name:'Pedido local',detail:'1 producto · 12 unidades',amount:'$24,00',date:'Ayer · 16:30',status:'Registrada'},
{name:'Venta de mostrador',detail:'4 productos · 6 unidades',amount:'$21,75',date:'Ayer · 11:05',status:'Registrada'}]
export const demoPurchases:BusinessRecord[]=[
{name:'Harina de trigo',detail:'Proveedor de muestra · 25 kg',amount:'$21,25',date:'12 oct 2026',status:'Registrada'},
{name:'Queso fresco',detail:'Proveedor de muestra · 10 kg',amount:'$32,00',date:'10 oct 2026',status:'Registrada'},
{name:'Levadura seca',detail:'Proveedor de muestra · 2 kg',amount:'$9,00',date:'08 oct 2026',status:'Registrada'},
{name:'Azúcar',detail:'Proveedor de muestra · 20 kg',amount:'$18,00',date:'05 oct 2026',status:'Registrada'}]
export const modules=[['Productos e inventario','Consulta y organiza tus productos y existencias.','/productos'],['Compras','Revisa las compras de tu negocio.','/compras'],['Ventas','Consulta ventas y sus totales.','/ventas'],['Informes','Explora resúmenes por semana y mes.','/informes']]
