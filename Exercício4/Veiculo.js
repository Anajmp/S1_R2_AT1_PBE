class Veiculo{
constructor(nome, placa, ano){
        this.nome = nome;
        this.placa = placa;
        this.ano = ano;
    }
}

class Carro extends Veiculo{
    constructor(nome, placa, ano, numeroPortas){
        super(nome, placa, ano);
        this.numeroPortas = numeroPortas;
    }

    abrirPorta(){
        console.log("Porta aberta");
    }
}

class Moto extends Veiculo{
    constructor(nome, placa, ano, cilindradas){
        super(nome, placa, ano);
        this.cilindradas = cilindradas;
    }

    empinar(){
        console.log("Moto empinada")
    }
}

const carro = new Carro("City", "A23", 2023, 4);
const moto = new Moto("Bmw", "P2e", 2014, 2);

moto.empinar();
carro.abrirPorta();
console.log(moto);
console.log(carro);