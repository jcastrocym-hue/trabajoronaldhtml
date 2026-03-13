function registrar() {

 let nombre = document.getElementById("nombre").value;
 let correo = document.getElementById("correo").value;

 if (nombre == "" || correo == "") {
  alert("Debes llenar todos los campos");
 } else {
  alert("Registro exitoso");
 }

}

function generar() {

 let numero = Math.floor(Math.random() * 10000);

 document.getElementById("password").value = numero;

}function agregar() {

 let tarea = document.getElementById("tarea").value;

 let li = document.createElement("li");

 li.innerText = tarea;

 document.getElementById("lista").appendChild(li);

}