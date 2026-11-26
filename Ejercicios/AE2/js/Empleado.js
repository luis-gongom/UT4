export class Empleado{
    static hoy = new Date();
    constructor (nombre, fecha, sexo, salario){
        this.nombre = nombre;
        this.fecha = new Date(fecha);
        this.sexo = sexo;
        this.salario = salario;
    }
    mostrar(){
        return this.nombre+" - "+this.fecha.toLocaleDateString()+" - "+this.sexo+" - "+this.salario+"€";
    }
    edad(){
        let edad = Empleado.hoy.getFullYear() - this.fecha.getFullYear();
        let mes = Empleado.hoy.getMonth() - this.fecha.getMonth();
        let dia = Empleado.hoy.getDate() - this.fecha.getDate();
        if (mes <0 || (mes==0 && dia <=0)){
            edad --;
        }
        return edad;
    }
}