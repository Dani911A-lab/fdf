function iniciarHaciendas(){

let boton=document.getElementById("btnRegresar");

if(boton){

boton.onclick=function(){

volverFlujo();

};

}


}


/* TITULO: VOLVER A FLUJO */

function volverFlujo(){

let contenido=document.getElementById("contenido");

if(!contenido){
return;
}


contenido.style.opacity="0";


setTimeout(()=>{


fetch("flujo.html")
.then(respuesta=>respuesta.text())
.then(html=>{


contenido.innerHTML=html;


contenido.style.opacity="1";


if(typeof iniciarFlujo==="function"){

iniciarFlujo();

}else{

cargarScriptFlujo();

}


});


},200);


}



/* TITULO: TARJETAS HACIENDAS */

document.addEventListener("click",function(e){


let tarjeta=e.target.closest(".hacienda-card");


if(!tarjeta){
return;
}


let nombre=tarjeta.querySelector("span").innerHTML;


console.log("Hacienda seleccionada:",nombre);


});



/* TITULO: EJECUTAR */

iniciarHaciendas();