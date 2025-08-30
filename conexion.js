function CambioTitulo() {
    document.getElementById("Titulo").innerText = "HTML & CSS: Curso práctico avanzado";
}

let reordered = false;
function OrdenColumnas() {
    const contenedor = document.getElementById("ContenedorSeccion");
    if (!reordered) {
        contenedor.style.flexDirection = "column"; 
        reordered = true;
    } else {
        contenedor.style.flexDirection = "row"; 
        reordered = false;
    }
}

function CambioColor() {
    const cuadros = document.querySelectorAll(".seccion h3, .seccion p");
    cuadros.forEach(el => {
        el.style.color = "#ff0800ff"; 
        el.style.fontFamily = "Abril Fatface"; 
    });
}

function AgregarImagen() {
    const footer = document.getElementById("footer");
    if (!document.getElementById("footerImagen")) {
        const imagen = document.createElement("img");
        imagen.id = "footerImagen";
        imagen.src = "Imagen/imagen.jpg"; 
        footer.appendChild(imagen);
    }
}
