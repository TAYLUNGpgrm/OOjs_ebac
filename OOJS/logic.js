// MÓDULO DE CONSTRUTORES
const car = {
    marca: "Lamborghini",
    modelo: "Urus",
    placa: 'ABC123',
    data: 2024,
    velocity: function() {
        console.log("450km/h");
    }
}

const car2 = {
    marca: "Lamborghini",
    modelo: "Galardo",
    placa: 'DEF456',
    data: 2023,
    velocity: function() {
        console.log("450km/h");
    }
}

function Carro(marca, modelo, placa, data) {
    this.marca = marca;
    this.modelo = modelo;
    this.placa = placa;
    this.data = data;
    this.velocity = function() {
        console.log("Acelerar");
    }
}

const carI1 = new Carro("Lamborghini", "Urus", 'ABC123', 2024);
const carI2 = new Carro("Lamborghini", "Galardo", "DEF456", 2023);

console.log(carI1);
console.log(carI2);

// MÓDULO DE TIPAGEM E INSTÂNCIAS

const nome = "Taylung";
const idade = 20;
const maior18 = true;
const pSigla = 'a';
const prof = ['HTML', 'CSS', 'JS', 'C/C++', 'JAVA', 'PYTHON'];

const Alef = {
    nome: nome,
    idade: idade,
    maior18: maior18,
    pSigla: pSigla,
    prof: prof,
}

console.log("Mostrando o construtor Alef:")
console.log(Alef);
console.log("A instância Alef, é do tipo objeto?")
console.log(Alef instanceof Object);
console.log("Tipagem dos dados construtores:")
console.log(typeof nome)
console.log(typeof idade)
console.log(typeof maior18)
console.log(typeof prof)
console.log(typeof Alef)

console.log(carI2 instanceof Object)
console.log(prof instanceof Object)

console.log(Alef.nome);
console.log()

function exibeAtributo(nomeAtributo) {
    console.log(Alef[nomeAtributo])
}

exibeAtributo('nome');


Alef.sobrenome = undefined;
Alef.nome = "Alef";



if(Alef['sobrenome']) {
    console.log("Dutra");
}

console.log("Em Alef, tem algum sobrenome?")

if ('sobrenome' in Alef) {
    console.log("Sim")
}

console.log(Alef.nome)
console.log(Alef['nome'])
