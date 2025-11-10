function sumar(){

    //Declarar variables
    const n1=parseInt(document.getElementById('n1').value);
    const n2=parseInt(document.getElementById('n2').value);

    const suma=n1+n2;
    //mostrar resultado en input con .value
    document.getElementById('resultado1').value=suma;
    document.getElementById('btsumar').style.background='blue';

    //mostrar resultado en etiqueta .innerText
    document.getElementById('resultado2').innerText=(`Total: ${suma}` );

    //innerHTML
    document.getElementById('resultado3').innerHTML=(`<h4>Total:${suma}</h4> `);

    //Alerta ventana emergente

    alert("El resultado de la suma es: "+ suma);

}

function dividir(){

    const n1=parseInt(document.getElementById('n1').value);
    const n2=parseInt(document.getElementById('n2').value);

    const dividir=n1/n2;

    document.getElementById('resultado1').value=dividir;
    document.getElementById('btdividir').style.background='blue';
}


function restar(){

    const n1=parseInt(document.getElementById('n1').value);
    const n2=parseInt(document.getElementById('n2').value);

    const restar=n1-n2;

    document.getElementById('resultado1').value=restar;
    document.getElementById('btdividir').style.background='blue';
}

function multiplicar(){

    const n1=parseInt(document.getElementById('n1').value);
    const n2=parseInt(document.getElementById('n2').value);

    const multiplicar=n1*n2;

    document.getElementById('resultado1').value=multiplicar;
    document.getElementById('btmultiplicar').style.background='blue';
}

function CalcularEdad(){

    //declarar las variables
    const fechanacimiento=new Date(document.getElementById('fechaNacimiento').value);
    const fechaactual=new Date();

    //Calcular la edad
    let edadcalcular=fechaactual.getFullYear()-fechanacimiento.getFullYear();

    if (fechaactual.getMonth() < fechanacimiento.getMonth() || 
        fechaactual.getMonth() == fechanacimiento.getMonth() &&
        fechaactual.getDay() < fechanacimiento.getDay()
    )
    
    {
        edadcalcular--;
    }

    //Mostrar el resultado 
    document.getElementById('resultadoEdad').value=edadcalcular;

}

function CalcularVenta(){

    //declarar las variables
    let valor=parseFloat(document.getElementById('valor').value);
    let cantidad=parseInt(document.getElementById('cantidad').value);
    
    let subtotal= valor * cantidad;
    let iva= subtotal * 0.19;
    let total= subtotal + iva;

    document.getElementById('subtotal').value= subtotal.toLocaleString();
    document.getElementById('iva').value= iva.toLocaleString();
    document.getElementById('total').value= total.toLocaleString();

}

function CalcularVenta2(){

    let producto=document.getElementById('nombre').value;
    let cantidad=parseInt(document.getElementById('cantidad').value);
    let valor=parseFloat(document.getElementById('valor').value);

    if(producto==""){
        alert("Ingrese un producto.")
        document.getElementById('nombre').style.borderColor='red';
}
    else{
        document.getElementById('nombre').style.borderColor='';
    }

    document.getElementById('resultado').style.display='block';
    
    //Crear variable de subtotal
    subtotal=cantidad*valor;
    iva=subtotal*0.19;

    document.getElementById('subtotal').value=subtotal.toLocaleString();
    document.getElementById('iva').value=iva.toLocaleString();
    
    let descuento=0;

    if (subtotal >= 350000) {
    descuento = subtotal * 0.22;

} else if (subtotal >= 200000) {
    descuento = subtotal * 0.15;

} else if (subtotal >= 100000) {
    descuento = subtotal * 0.10;

} else {

    descuento = 0;
}
    document.getElementById('descuento').value=descuento.toLocaleString();

    let total=subtotal + iva - descuento;
    document.getElementById('total').value=total.toLocaleString();
}

function venta3() {
    let producto = document.getElementById('nombre').value;
    let cantidad = parseInt(document.getElementById('cantidad').value);
    let valor = parseFloat(document.getElementById('valor').value);

  const subtotal = valor * cantidad;

    let iva = 0;
    if (producto !== "huevo") {
        iva = subtotal * 0.19;
    }

    let descuento = 0;

    const total = subtotal + iva - descuento;

    document.getElementById("subtotal").innerText = subtotal.toLocaleString();
    document.getElementById("iva").innerText = iva.toLocaleString();
    document.getElementById("descuento").innerText = descuento.toLocaleString();
    document.getElementById("total").innerText = total.toLocaleString();
}