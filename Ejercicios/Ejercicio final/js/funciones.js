import { guardarLS } from "./LocalStorage.js";
import { Pelicula } from "./Pelicula.js";

export let mostrarPeliculas = (mensaje, peliculas) => {
    let cadena = "<h2>"+mensaje+"</h2>";
    cadena+="<ul>";
    for (let i =0 ; i<peliculas.length; i++){
        cadena+="<li>"+peliculas[i].mostrarInformacion()+"</li>";
    }
    cadena+"</ul>";
    return cadena;
}

export let nuevaPelicula = (peliculas) => {
    peliculas.push(new Pelicula("El Padrino II", "Francis Ford Coppola", "Crimen / Drama", 1979, new Date("2026-03-19"), 9.7, true));
    guardarLS(peliculas);
    return peliculas;
}

export let filtarPorTitulo = (titulo, peliculas) => {
    return peliculas.filter(pelicula => pelicula.titulo == titulo);
}

export let filtarPorGenero = (genero, peliculas) => {
    return peliculas.filter(pelicula => pelicula.genero == genero);
}

export let filtarPorVista = (peliculas) => {
    return peliculas.filter(pelicula => pelicula.vista);
}
export let filtarPorPendiente = (peliculas) => {
    return peliculas.filter(pelicula => !pelicula.vista);
}

export let OrdenarPorTitulo = (peliculas) => {
    return peliculas.sort((a,b) => a.titulo.localeCompare(b.titulo, 'es'));
}
export let OrdenarAnio = (peliculas) => {
    return peliculas.sort((a,b) => a.anio_estreno - b.anio_estreno);
}
export let OrdenarPuntuacion = (peliculas) => {
    return peliculas.sort((a,b) => a.puntuacion - b.puntuacion);
}

export let modificarPelicula = (titulo, peliculas) => {
    let nuevas = [];
    for (let i=0; i<peliculas.length;i++){
        if (peliculas[i].titulo!=titulo){
            nuevas.push(peliculas[i]);
        }else{
            nuevas.push(new Pelicula(peliculas[i].titulo, peliculas[i].director, peliculas[i].genero, peliculas[i].anio_estreno, new Date(peliculas[i].fecha_vis), -1, false));
        }
    }
    guardarLS(nuevas);
    return nuevas;
}

export let eliminarPelicula = (titulo, peliculas) => {
    let nuevas = [];
    for (let i=0; i<peliculas.length;i++){
        if (peliculas[i].titulo!=titulo){
            nuevas.push(peliculas[i]);
        }
    }
    guardarLS(nuevas);
    return nuevas;
}

export let marcarPeliculaVista = (titulo, peliculas) =>{
    for (let i=0; i<peliculas.length;i++){
        if (peliculas[i].titulo==titulo){
            peliculas[i].marcarComoVista(new Date("2026-11-11"));
        }
    }
    guardarLS(peliculas);
    return peliculas;
}

export let modificarPuntuacion = (titulo, peliculas) =>{
    for (let i=0; i<peliculas.length;i++){
        if (peliculas[i].titulo==titulo){
            peliculas[i].actualizarPuntuacion(10);
        }
    }
    guardarLS(peliculas);
    return peliculas;
}