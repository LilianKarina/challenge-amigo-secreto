// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos= [];
let amigosMaximo=4;


function limpiarCaja() {
    document.getElementById("amigo").value= "";
}

function hallarMaximoDeNombres(){
    let contarNombres = amigos.length;
    if ( contarNombres >= amigosMaximo){
        asignarTextoElemento('h2', 'Has alcanzado el numero maximo de amigos');
        return;
    }
}


function sortearAmigo(){
    let numeroAleatorio = Math.floor(Math.random()*amigos.length);
    const lista = document.getElementById("resultado");
    lista.innerHTML="";
    lista.innerHTML = amigos[numeroAleatorio];
      
}
 
function mostrarListaAmigos() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach((amigo) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarNombresIngresados() {
    let nombreIngresado = document.getElementById("amigo").value.trim();
    if (nombreIngresado === "") {
        asignarTextoElemento("h2", 'Ingrese el nombre de un amigo.')
        //let elementoHTML = document.querySelector('h2');
        //elementoHTML.innerHTML='Introduzca el nombre de un amigo';
        limpiarCaja();
    } else {
        if (amigos.includes(nombreIngresado)) {
            asignarTextoElemento('h2', 'Ese nombre ya existe, ingrese otro');
            limpiarCaja();
        } else {
        asignarTextoElemento('h2', 'Digite el nombre de sus amigos');
        agregarAmigo(nombreIngresado.trim());
        mostrarListaAmigos();
        //hallarMaximoDeNombres();
    }

}

}
function main(){
    if (amigos.length >= amigosMaximo){
        asignarTextoElemento('h2', 'Haz alcanzado el numero maximo de nombres');
        limpiarCaja();
        // falta limpiar input, desactivar button
    } else {
        verificarNombresIngresados();
        }
}


function agregarAmigo(nombre) {
    
        amigos.push(nombre);
        console.log(amigos);
        limpiarCaja();
        return;
}



