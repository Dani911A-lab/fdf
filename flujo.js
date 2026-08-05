/* TITULO: VARIABLE GLOBAL */
let flujoJSON=[];
let empresaActual="";
let empresas=[];
let indiceEmpresa=0;
/* TITULO: INICIO MODULO FLUJO */
async function iniciarFlujo(){
try{
let respuesta=await fetch("data/flujo.json");
flujoJSON=await respuesta.json();
empresas=[...new Set(flujoJSON.map(item=>item.EMPRESA))];
if(empresas.length>0){
empresaActual=empresas[0];
let titulo=document.getElementById("empresaActual");
if(titulo){
titulo.innerHTML=empresaActual.replace(/ S\.A\.?/gi,"");
}
}
let boton=document.getElementById("btnEmpresa");
if(boton){
boton.onclick=cambiarEmpresa;
}
calcularUtilidadGlobal();
calcularUtilidadSemanal();
}catch(error){
console.error("Error cargando flujo:",error);
}
}
/* TITULO: CAMBIAR EMPRESA */
function cambiarEmpresa(){
if(empresas.length===0){
return;
}
let titulo=document.getElementById("empresaActual");
if(!titulo){
return;
}
titulo.classList.remove("titulo-salida");
titulo.classList.add("titulo-salida");
setTimeout(()=>{
indiceEmpresa++;
if(indiceEmpresa>=empresas.length){
indiceEmpresa=0;
}
empresaActual=empresas[indiceEmpresa];
titulo.innerHTML=empresaActual.replace(/ S\.A\.?/gi,"");
titulo.classList.remove("titulo-salida");
titulo.classList.add("titulo-entrada");
setTimeout(()=>{
titulo.classList.remove("titulo-entrada");
},400);
calcularUtilidadGlobal();
calcularUtilidadSemanal();
},80);
}
/* TITULO: CONVERSION NUMERICA */
function numero(valor){
return Number(String(valor||0).replace(/,/g,""))||0;
}
/* TITULO: UTILIDAD GLOBAL */
/* TITULO: UTILIDAD GLOBAL */
function calcularUtilidadGlobal(){
let ingresos=0;
let gastos=0;
flujoJSON.forEach(item=>{
if(item.EMPRESA!==empresaActual){
return;
}
if(item.TIPO_MOV==="INGRESO"){
ingresos+=numero(item.TOTAL);
}
if(item.TIPO_MOV==="GASTO"){
gastos+=numero(item.TOTAL);
}
});
let utilidad=ingresos-gastos;
actualizarValor("valorIngreso",formatoDinero(ingresos));
actualizarValor("valorGasto",formatoDinero(gastos));
actualizarValor("valorUtilidad",formatoDinero(utilidad));
let barraIngreso=document.getElementById("barraIngreso");
let barraGasto=document.getElementById("barraGasto");
let barraUtilidad=document.getElementById("barraUtilidad");
let total=ingresos+gastos+Math.abs(utilidad);
if(total>0){
let porcentajeIngreso=(ingresos/total)*100;
let porcentajeGasto=(gastos/total)*100;
let porcentajeUtilidad=(Math.abs(utilidad)/total)*100;
if(barraIngreso){
barraIngreso.style.position="relative";
barraIngreso.style.left="0%";
barraIngreso.style.width=porcentajeIngreso+"%";
}
if(barraGasto){
barraGasto.style.position="relative";
barraGasto.style.left="0%";
barraGasto.style.width=porcentajeGasto+"%";
}
if(barraUtilidad){
barraUtilidad.style.position="relative";
barraUtilidad.style.left="0%";
barraUtilidad.style.width=porcentajeUtilidad+"%";
}
}else{
if(barraIngreso){
barraIngreso.style.width="0%";
}
if(barraGasto){
barraGasto.style.width="0%";
}
if(barraUtilidad){
barraUtilidad.style.width="0%";
}
}
}
/* TITULO: ACTUALIZAR VALOR */
function actualizarValor(id,valor){
let elemento=document.getElementById(id);
if(elemento){
elemento.innerHTML=valor;
}
}
/* TITULO: UTILIDAD SEMANAL */
function calcularUtilidadSemanal(){
let semanas={};
for(let i=1;i<=52;i++){
semanas[i]={
sem:i,
utilidad:0
};
}
flujoJSON.forEach(item=>{
if(item.EMPRESA!==empresaActual){
return;
}
let semana=Number(item.SEM);
if(!semana||semana>52){
return;
}
if(item.TIPO_MOV==="INGRESO"){
semanas[semana].utilidad+=numero(item.TOTAL);
}
if(item.TIPO_MOV==="GASTO"){
semanas[semana].utilidad-=numero(item.TOTAL);
}
});
let datos=[];
Object.values(semanas).forEach(item=>{
datos.push(item);
});
crearGraficoSemanal(datos);
}
/* TITULO: CREAR GRAFICO */
function crearGraficoSemanal(datos){
let contenedor=document.getElementById("graficoSemanal");
if(!contenedor){
return;
}
contenedor.innerHTML="";
let max=Math.max(...datos.map(item=>Math.abs(item.utilidad)));
if(max===0){
max=1;
}
crearEjeVertical(contenedor,max);
crearLineaBase(contenedor);
crearFondoMeses(contenedor,datos);
crearMesesGrafico(contenedor);
let zona=document.createElement("div");
zona.className="zona-barras";
datos.forEach(item=>{
crearColumnaSemana(zona,item,max);
});
contenedor.appendChild(zona);
}
/* TITULO: EJE VERTICAL */
function crearEjeVertical(contenedor,max){
let eje=document.createElement("div");
eje.className="eje-vertical";
eje.innerHTML=`
<span>${formatoCorto(max)}</span>
<span>${formatoCorto(max/2)}</span>
<span>$0</span>
<span>-${formatoCorto(max/2)}</span>
<span>-${formatoCorto(max)}</span>
`;
contenedor.appendChild(eje);
}
/* TITULO: LINEA BASE */
function crearLineaBase(contenedor){
let linea=document.createElement("div");
linea.className="linea-base";
contenedor.appendChild(linea);
}
/* TITULO: FONDO MENSUAL PROPORCIONAL */
function crearFondoMeses(contenedor,datos){
let meses=[
["ENERO",1,5],
["FEBRERO",6,9],
["MARZO",10,13],
["ABRIL",14,18],
["MAYO",19,22],
["JUNIO",23,26],
["JULIO",27,31],
["AGOSTO",32,35],
["SEPTIEMBRE",36,39],
["OCTUBRE",40,44],
["NOVIEMBRE",45,48],
["DICIEMBRE",49,52]
];
let valores=[];
meses.forEach(mes=>{
let utilidad=0;
for(let i=mes[1];i<=mes[2];i++){
let semana=datos.find(x=>x.sem===i);
if(semana){
utilidad+=semana.utilidad;
}
}
valores.push(utilidad);
});
let max=Math.max(...valores.map(x=>Math.abs(x)));
if(max===0){
max=1;
}
let fondo=document.createElement("div");
fondo.className="fondo-meses";
meses.forEach((mes,index)=>{
let utilidad=valores[index];
let porcentaje=(Math.abs(utilidad)/max)*50;
let bloque=document.createElement("div");
bloque.className="bloque-mes";
let inicio=((mes[1]-1)/52)*100;
let ancho=((mes[2]-mes[1]+1)/52)*100;
bloque.style.left=inicio+"%";
bloque.style.width=ancho+"%";
bloque.style.height=porcentaje+"%";
if(utilidad>=0){
bloque.classList.add("mes-positivo");
bloque.style.bottom="50%";
}else{
bloque.classList.add("mes-negativo");
bloque.style.top="50%";
}
fondo.appendChild(bloque);
});
contenedor.appendChild(fondo);
}
/* TITULO: CREAR BARRAS */
function crearColumnaSemana(contenedor,item,max){
let columna=document.createElement("div");
columna.className="barra-contenedor";
let barra=document.createElement("div");
barra.className="barra-semana";
if(item.utilidad<0){
barra.classList.add("negativa");
}
let alturaFinal=(Math.abs(item.utilidad)/max)*80;
barra.style.height="0px";
let tooltip=document.createElement("div");
tooltip.className="tooltip-utilidad";
tooltip.innerHTML=formatoDinero(item.utilidad);
let semana=document.createElement("span");
semana.className="etiqueta-semana";
semana.innerHTML=String(item.sem).padStart(2,"0");
columna.appendChild(tooltip);
columna.appendChild(barra);
columna.appendChild(semana);
contenedor.appendChild(columna);
requestAnimationFrame(()=>{
requestAnimationFrame(()=>{
barra.style.height=alturaFinal+"px";
});
});
}
/* TITULO: MESES SUPERIORES */
function crearMesesGrafico(contenedor){
let meses=[
["ENERO",1,5],
["FEBRERO",6,9],
["MARZO",10,13],
["ABRIL",14,18],
["MAYO",19,22],
["JUNIO",23,26],
["JULIO",27,31],
["AGOSTO",32,35],
["SEPTIEMBRE",36,39],
["OCTUBRE",40,44],
["NOVIEMBRE",45,48],
["DICIEMBRE",49,52]
];
let zona=document.createElement("div");
zona.className="meses-grafico";
meses.forEach(mes=>{
let inicio=((mes[1]-1)/52)*100;
let fin=(mes[2]/52)*100;
let centro=(inicio+fin)/2;
let texto=document.createElement("div");
texto.className="mes-grafico";
texto.style.left=centro+"%";
texto.innerHTML=mes[0];
zona.appendChild(texto);
if(mes[1]!==1){
let linea=document.createElement("div");
linea.className="separador-mes";
linea.style.left=inicio+"%";
zona.appendChild(linea);
}
});
contenedor.appendChild(zona);
}
 /* TITULO: FORMATO DINERO */
function formatoDinero(valor){
return "$"+valor.toLocaleString("en-US",{
maximumFractionDigits:0
});
}
/* TITULO: FORMATO EJE */
function formatoCorto(valor){
if(Math.abs(valor)>=1000000){
return "$"+(valor/1000000).toFixed(1)+"M";
}
if(Math.abs(valor)>=1000){
return "$"+Math.round(valor/1000)+"K";
}
return "$"+Math.round(valor);
}
/* TITULO: ANIMACION CAMBIO EMPRESA */
function animarCambioEmpresa(callback){
let grafico=document.getElementById("graficoSemanal");
if(!grafico){
callback();
return;
}
let barras=document.querySelectorAll(".barra-semana");
let fondos=document.querySelectorAll(".bloque-mes");
barras.forEach(barra=>{
barra.style.transition=".25s ease";
barra.style.height="0px";
});
fondos.forEach(fondo=>{
fondo.style.transition=".25s ease";
fondo.style.height="0%";
});
setTimeout(()=>{
callback();
},260);
}
/* TITULO: EJECUTAR */
iniciarFlujo();