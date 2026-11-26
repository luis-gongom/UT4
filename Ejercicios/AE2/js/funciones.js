

export let mostrar_empleados = (mensaje, empleados) => {
    let cadena = "<h2>"+mensaje+"</h2>";
   cadena+="<ul>";
    for (let i=0; i<empleados.length;i++){
        cadena+="<li>"+empleados[i].mostrar()+"</li>";
    }
    cadena+="</ul>";    
    return cadena;
}

export let ordenar_alfabetico = (empleados) =>{
    return empleados.toSorted((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
}
export let ordenar_salario = (empleados) => {
    return empleados.toSorted((a, b) => b.salario - a.salario);
}
export let salario_medio = (empleados) => {
    return empleados.reduce((acc, empleado) => acc+empleado.salario, 0)/empleados.length;
}
export let salarios_mayores_que = (empleados, filtro) => {
    return empleados.filter(empleado => empleado.salario > filtro);
}

export let empleado_mas_menos_salario = (empleados) => {
    return {
        mayor: empleados.reduce((acc, empleado) => empleado.salario> acc.salario ? empleado : acc),
        menor: empleados.reduce((acc, empleado) => empleado.salario< acc.salario ? empleado : acc)
    }
}
export let empleados_sexo = (empleados) => {
    return {
        H: empleados.filter(emp => emp.sexo === "H").length,
        Hs :empleados.filter(emp => emp.sexo === "H"),
        M: empleados.filter(emp => emp.sexo === "M").length,
        Ms: empleados.filter(emp => emp.sexo === "M")
    }
}

export let edades_mayores_que = (empleados, filtro) => {
    return empleados.filter(empleado => empleado.edad() > filtro);
}