/*
El area de un circulo es igual a pi * R^2
*/
function calculo(R){
    return  Math.PI * R ** 2;
    
}
function CalcularArea(){
    // prueba unitaria
    // console.log("Hola sena")

    let radio = document.getElementById("radio").value;
    let resultado = document.getElementById("resultado");
    
    if(radio <= 0){
        resultado.innerText = `El area del circulo no pudo ser menor o igual a cero`;
    }else{
        let Area = calculo(radio);
        resultado.innerText = `El area del circulo es: ${Area}`;
    }

}
// let pruebaFuncionCalculo = calculo(3); 
// console.log(`El area del circulo es: ${pruebaFuncionCalculo}`) 