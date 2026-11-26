import { Empleado } from "./Empleado.js";
export let cargarLS = (datos) =>{
    let empleados = [];
    for (let i=0; i<datos.length; i++){
        empleados.push(new Empleado(datos[i].nombre, datos[i].fecha, datos[i].sexo, datos[i].salario));
    }
    return empleados;
}
export let insertarEmpleadosLS = (empleados) => {
    localStorage.setItem("empresa", JSON.stringify(empleados));
}