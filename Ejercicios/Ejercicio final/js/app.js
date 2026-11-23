import {parsearLS, guardarLS} from './LocalStorage.js';
import { Pelicula } from './Pelicula.js'; 
import { mostrarPeliculas, nuevaPelicula, filtarPorTitulo, filtarPorGenero, filtarPorPendiente, filtarPorVista, OrdenarPorTitulo, OrdenarAnio, OrdenarPuntuacion, modificarPelicula, eliminarPelicula, marcarPeliculaVista, modificarPuntuacion} from './funciones.js';

let datos = localStorage.getItem("peliculas");
let peliculas = [];
let div = document.getElementById("ejercicio-contenedor");
if (datos != null){
    peliculas = parsearLS(JSON.parse(datos)); 
}else{
    let pelicula1 = new Pelicula( "Scream", "Wes Craven", "Terror / Slasher", 1996, new Date("2026-10-31"), 8.5, true);
    peliculas.push(pelicula1);
    let pelicula2 = new Pelicula("El laberinto del fauno", "Guillermo del Toro", "Fantasía oscura", 2006, new Date("2026-09-15"), 9.2, true);
    peliculas.push(pelicula2);
    let pelicula3 = new Pelicula("La sociedad de la nieve", "J. A. Bayona", "Drama / Supervivencia", 2023, new Date("2026-05-12"), 8.8, false);
    peliculas.push(pelicula3);
    let pelicula4 = new Pelicula("El Padrino", "Francis Ford Coppola", "Crimen / Drama", 1972, new Date("2026-01-20"), 9.8, true);
    peliculas.push(pelicula4);
    guardarLS(peliculas);
}

div.innerHTML+=mostrarPeliculas("Listado de peliculas", peliculas);

peliculas=nuevaPelicula(peliculas);
div.innerHTML+=mostrarPeliculas("Listado de peliculas actualizado", peliculas);

div.innerHTML+=mostrarPeliculas("Listado de peliculas con titulo 'El Padrino'", filtarPorTitulo("El Padrino", peliculas));

div.innerHTML+=mostrarPeliculas("Listado de peliculas con genero 'Crimen / Drama'", filtarPorGenero("Crimen / Drama", peliculas));

div.innerHTML+=mostrarPeliculas("Listado de peliculas vistas", filtarPorVista(peliculas));
div.innerHTML+=mostrarPeliculas("Listado de peliculas pendientes", filtarPorPendiente(peliculas));


div.innerHTML+=mostrarPeliculas("Listado de peliculas ordenando titulo", OrdenarPorTitulo(peliculas));
div.innerHTML+=mostrarPeliculas("Listado de peliculas ordenando año", OrdenarAnio(peliculas));
div.innerHTML+=mostrarPeliculas("Listado de peliculas ordenando puntuación", OrdenarPuntuacion(peliculas));

peliculas=modificarPelicula("El Padrino II", peliculas);
div.innerHTML+=mostrarPeliculas("Listado de peliculas actualizado tras modificar El Padrino II", peliculas);

peliculas=eliminarPelicula("El Padrino II", peliculas);
div.innerHTML+=mostrarPeliculas("Listado de peliculas actualizado tras eliminar El Padrino II", peliculas);

peliculas=marcarPeliculaVista("El laberinto del fauno", peliculas);
div.innerHTML+=mostrarPeliculas("Listado de peliculas actualizado tras marcar como vista El laberinto del Fauno", peliculas);

peliculas=modificarPuntuacion("El laberinto del fauno", peliculas);
div.innerHTML+=mostrarPeliculas("Listado de peliculas actualizado tras modificar puntuacion El laberinto del Fauno", peliculas);