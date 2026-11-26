import * as funciones from "./funciones.js";
import { cargarLS, insertarEmpleadosLS } from "./localStorage.js";
import { Empleado } from "./Empleado.js";

let div = document.getElementById("ejercicio-contenedor");

let empleados = [];

let datos = localStorage.getItem("empresa");

if (datos != null){
    empleados = cargarLS(JSON.parse(datos));
}else{
    let e1 =  new Empleado('Laura García', '1990-05-14', 'M', 32500);
    empleados.push(e1);
    let e2 =  new Empleado('Carlos Mendoza', '1985-11-23', 'H', 41000.50);
    empleados.push(e2);
    let e3 =  new Empleado('Elena Ruiz', '1995-02-08', 'M', 28900);
    empleados.push(e3);
    let e4 = new Empleado('Javier Torres', '1979-08-30', 'H', 54200.75);
    empleados.push(e4);
    insertarEmpleadosLS(empleados);
}
div.innerHTML+=funciones.mostrar_empleados("Listado de empleados", empleados);

let alfabeticos = funciones.ordenar_alfabetico(empleados);
div.innerHTML+=funciones.mostrar_empleados("Listado alfabeticos de empleados", alfabeticos);

let salarios = funciones.ordenar_salario(empleados);
div.innerHTML+=funciones.mostrar_empleados("Listado salarial de empleados", salarios);

let filtro = 30000;
div.innerHTML+=funciones.mostrar_empleados("Listado empleados con salario mayor que "+filtro+" €", funciones.salarios_mayores_que(empleados, filtro));

div.innerHTML+="<p>El salario medio es: "+funciones.salario_medio(empleados)+" €.</p>";


let empleados_salario = funciones.empleado_mas_menos_salario(empleados);
div.innerHTML+="<p>El empleado con mayor salario es: "+empleados_salario.mayor.mostrar()+"</p>";
div.innerHTML+="<p>El empleado con menor salario es: "+empleados_salario.menor.mostrar()+"</p>";

let empleados_sexo = funciones.empleados_sexo(empleados);
div.innerHTML+="<p>Hay  "+empleados_sexo.H+" hombres.</p>";
div.innerHTML+="<p>Hay  "+empleados_sexo.M+" mujeres.</p>";
div.innerHTML+=funciones.mostrar_empleados("Listado hombres", empleados_sexo.Hs);
div.innerHTML+=funciones.mostrar_empleados("Listado mujeres", empleados_sexo.Ms);

filtro = 34;
div.innerHTML+=funciones.mostrar_empleados("Listado empleados con edad mayor que "+filtro+" años", funciones.edades_mayores_que(empleados, filtro));

