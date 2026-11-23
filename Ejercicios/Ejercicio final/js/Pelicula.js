export class Pelicula {
    constructor (titulo, director, genero, anio_estreno, fecha_vis, puntuacion, vista){
        this.titulo = titulo;
        this.director = director;
        this.genero = genero;
        this.anio_estreno = anio_estreno;
        this.fecha_vis = fecha_vis;
        this.puntuacion = puntuacion;
        this.vista = vista;
    }
    mostrarInformacion (){
        return this.titulo+" - "+this.director+" - "+this.genero+" - "+this.anio_estreno+" - "+this.fecha_vis.toLocaleDateString()+" - "+this.puntuacion+" - "+this.vista;
    }
    marcarComoVista(fecha){
        this.fecha_vis=fecha;
        this.vista=true;
    }
    actualizarPuntuacion (valor){
        this.puntuacion = valor;
    }
    esClasica () {
        let hoy = new Date();
        return (hoy.getFullYear() - this.anio_estreno) > 25;
    }
}