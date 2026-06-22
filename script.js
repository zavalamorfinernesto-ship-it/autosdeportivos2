function enviarFormulario(){

let nombre = document.getElementById("nombre").value;
let correo = document.getElementById("correo").value;

if(nombre === "" || correo === ""){
alert("Por favor completa todos los campos.");
return;
}

document.getElementById("mensaje").innerHTML =
"Gracias por contactarnos, " + nombre + ". Tu mensaje ha sido enviado.";

}