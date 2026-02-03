"use strict";
/*
class GYM{
    peso:number;
    estatura:number;
    constructor(peso:number,estatura:number){
        this.peso=peso;
        this.estatura=estatura;
    }
    public IMC(): void{
        let estado;
        let imc = (this.peso/(this.estatura*this.estatura));
        if (imc>=18.5){
            estado="Bajo peso";
        } else if(imc>=18.5 && imc <=24.9){
            estado="peso normal";
        } else if(imc>=25 && imc <= 29.9){
            estado = "sobrepeso";
        } else if(imc>=30){
            estado = "obesidad";
        }
        console.log("El IMC es de: "+imc+" y su estado es: "+estado);
    }
}

let cliente = new GYM(105,1.76)
cliente.IMC()
*/
Object.defineProperty(exports, "__esModule", { value: true });
class Conversor {
    constructor(escala, temperatura) {
        this.escala = escala;
        this.temperatura = temperatura;
    }
    FC() {
        if (this.escala === "C") {
            let fahrenheit = (this.temperatura * 9 / 5) + 32;
            console.log("La temperatura en Fahrenheit es: " + fahrenheit);
        }
    }
    CF() {
        if (this.escala === "F") {
            let celsius = (this.temperatura - 32) * 5 / 9;
            console.log("La temperatura en Celsius es: " + celsius);
        }
    }
    KF() {
        if (this.escala === "F") {
            let kelvin = (this.temperatura - 32) * 5 / 9 + 273.15;
            console.log("La temperatura en Kelvin es: " + kelvin);
        }
    }
    KC() {
        if (this.escala === "C") {
            let kelvin = this.temperatura + 273.15;
            console.log("La temperatura en Kelvin es: " + kelvin);
        }
    }
}
let aire = new Conversor("F", 45);
class instituto {
    constructor(falta, estudiante) {
        this.falta = falta;
        this.estudiante = estudiante;
    }
    seleccion() {
        if (this.falta == 1) {
            console.log("El estudiante: " + this.estudiante + " cometió Infracción por llegada tardía, cancelar $1");
        }
        else if (this.falta == 3) {
            console.log("El estudiante: " + this.estudiante + " cometió Infracción por caminar por los pasillos en horas de clase, cancelar $3");
        }
        else if (this.falta == 5) {
            console.log("El estudiante: " + this.estudiante + " cometió Infracción por no andar vestimenta apropiada, cancelar $5");
        }
        else if (this.falta == 10) {
            console.log("El estudiante: " + this.estudiante + " cometió Infracción por no hacer uso adecuado de las instalaciones, cancelar $10");
        }
    }
}
let estudiante = new instituto(5, "Juanito");
//# sourceMappingURL=index.js.map