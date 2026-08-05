async function cargarModulo(archivo){
let contenido=document.getElementById("contenido");
try{
let respuesta=await fetch(archivo);
let html=await respuesta.text();
contenido.innerHTML=html;
if(archivo==="flujo.html"){
if(typeof iniciarFlujo==="function"){
iniciarFlujo();
}else{
cargarScriptFlujo();
}
}
}catch(error){
console.error("Error cargando módulo:",error);
}
}
function limpiarModulo(){
document.getElementById("contenido").innerHTML="";
}
function cargarScriptFlujo(){
let script=document.createElement("script");
script.src="flujo.js";
script.onload=function(){
if(typeof iniciarFlujo==="function"){
iniciarFlujo();
}
};
document.body.appendChild(script);
}
/* TITULO: CARGAR MODULO COMPLETO */
function cargarModuloCompleto(html,css,js){
let contenido=document.getElementById("contenido");
fetch(html)
.then(respuesta=>respuesta.text())
.then(data=>{
contenido.innerHTML=data;
let estilo=document.createElement("link");
estilo.rel="stylesheet";
estilo.href=css;
document.head.appendChild(estilo);
let script=document.createElement("script");
script.src=js;
script.onload=function(){
if(typeof iniciarFlujoHacienda==="function"){
iniciarFlujoHacienda();
}
};
document.body.appendChild(script);
})
.catch(error=>{
console.error("Error cargando modulo completo:",error);
});
}
/* TITULO: NAVEGACION PRINCIPAL */
document.querySelectorAll(".menu-item").forEach(item=>{
item.addEventListener("click",function(e){
e.preventDefault();
document.querySelectorAll(".menu-item").forEach(opcion=>{
opcion.classList.remove("active");
});
this.classList.add("active");
let modulo=this.dataset.modulo;
if(modulo==="flujo"){
cargarModulo("flujo.html");
}else{
limpiarModulo();
}
});
});
/* TITULO: NAVEGACION HACIENDAS */
document.addEventListener("click",function(e){
if(e.target.closest("#btnSucursales")){
cargarModuloCompleto(
"flujo-hacienda.html",
"flujo-hacienda.css",
"flujo-hacienda.js"
);
}
if(e.target.closest("#btnRegresarHacienda")){
cargarModulo("flujo.html");
}
});
/* TITULO: SISTEMA DE TEMAS */
const temas={
azul:{
degradado1:"#cfe0ff8d",
degradado2:"#dbe8ff",
degradado3:"#edf4ff",
degradado4:"#f7fbff",
normal:"#3478f6",
oscuro:"#245dcc"
},
verde:{
degradado1:"#edffbb98",
degradado2:"#e8ffd5",
degradado3:"#f8ffee",
degradado4:"#f5ffee",
normal:"#7fa92b",
oscuro:"#6a9213"
},
naranja:{
degradado1:"#ffe0adad",
degradado2:"#ffebc7",
degradado3:"#fff3dc",
degradado4:"#fff8ed",
normal:"#f59e0b",
oscuro:"#d97706"
},
rojo:{
degradado1:"#ffc5ed89",
degradado2:"#ffdada94",
degradado3:"#ffeaea",
degradado4:"#fff5f5",
normal:"#ef44ab",
oscuro:"#b91ca1"
}
};
function cambiarTema(nombre){
let tema=temas[nombre];
if(!tema){
return;
}
document.documentElement.style.setProperty("--degradado-1",tema.degradado1);
document.documentElement.style.setProperty("--degradado-2",tema.degradado2);
document.documentElement.style.setProperty("--degradado-3",tema.degradado3);
document.documentElement.style.setProperty("--degradado-4",tema.degradado4);
document.documentElement.style.setProperty("--tema",tema.normal);
document.documentElement.style.setProperty("--tema-oscuro",tema.oscuro);
document.querySelectorAll(".tema").forEach(item=>{
item.classList.remove("activo");
});
let boton=document.querySelector(".tema."+nombre);
if(boton){
boton.classList.add("activo");
}
localStorage.setItem("temaSeleccionado",nombre);
}
document.querySelectorAll(".tema").forEach(item=>{
item.addEventListener("click",function(){
let tema=this.dataset.tema;
cambiarTema(tema);
});
});
let temaGuardado=localStorage.getItem("temaSeleccionado");
if(temaGuardado){
cambiarTema(temaGuardado);
}else{
cambiarTema("verde");
}