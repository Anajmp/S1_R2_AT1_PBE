class Funcionario{
    constructor(nome, cargo, salario){
        this.nome = nome;
        this.cargo = cargo;
        this.salario = salario;
    }

    //Métodos: getNome, getCargo, getSalario, setSalario

    getNome(){
        return this.nome;
    }

    getCargo(){
        return this.cargo;
    }

    getSalario(){
        return this.salario;
    }

    setSalario(valor){
        if (valor > 0){
            this.salario = valor;
        } else {
            return "Valor inválido para salário"
        }
    }

}

let funcionario = [
    new Funcionario("Ana", "DEV" ),
    new Funcionario("Kaique", "ADM"),
    new Funcionario("Julia", "Full Stack")
]

funcionario[0].setSalario(3000);
console.log(funcionario[0]);
