import { Pelicula } from './Pelicula.js'; 

export let parsearLS = (datos) => {
    let peliculas = [];
    for (let i=0; i<datos.length; i++){
        let p = new Pelicula(datos[i].titulo,datos[i].director, datos[i].genero, datos[i].anio_estreno, new Date(datos[i].fecha_vis), datos[i].puntuacion, datos[i].vista);
        peliculas.push(p);
    }
    return peliculas;
}

export let guardarLS = (peliculas) => {
    localStorage.setItem("peliculas", JSON.stringify(peliculas));
}