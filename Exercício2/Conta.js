class Conta {
    #saldo
    constructor(saldo, numero, titular){
        this.numero = numero,
        this.titular = titular
        this.#saldo = saldo
    }

    depositar(valor){
        if (valor > 0){
            this.#saldo += valor;
        } else {
            return "Valor inválido para depósito"
        }
    }

    sacar(valor){
        if (valor > 0 && valor <= this.#saldo) {
            this.#saldo -= valor;
        }else {
            return `Saque inválido!`
        }
    }


    consultarSaldo(){
        return this.#saldo;
    }
}

let conta = (new Conta(1000 ,"0909", "Ana"));

conta.depositar(700);
conta.sacar(200);
console.log(
    "Titular da conta:", conta.titular,
    "Numero:", conta.numero,
    "Saldo da conta:", conta.consultarSaldo());