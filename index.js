class Atleta {
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
        this.categoria = null;
        this.imc = null;
        this.media = null;
    }

    calculaCategoria() {

        if (this.idade >= 9 && this.idade <= 11) {
            this.categoria = "Infantil";
        } else if (this.idade >= 12 && this.idade <= 13) {
            this.categoria = "Juvenil";
        } else if (this.idade >= 14 && this.idade <= 15) {
            this.categoria = "Intermediário";
        } else if (this.idade >= 16 && this.idade <= 30) {
            this.categoria = "Adulto";
        } else {
            this.categoria = "Sem categoria";
        }
    }

    calculaIMC() {
        this.imc = (this.peso) / (this.altura * this.altura);
    }

    calculaMediaValida() {

        let notasOrdenadas = this.notas.slice().sort(function (a, b) {
            return a - b;
        });

        let notasValidas = notasOrdenadas.slice(1, 4);

        let soma = 0;
        notasValidas.forEach(function (nota) {
            soma += nota;
        });

        this.media = soma / notasValidas.length;
    }


    obtemNomeAtleta() {
        return this.nome;
    }

    obtemIdadeAtleta() {
        return this.idade;
    }
    obtemPesoAtleta() {
        return this.peso;

    }
    obtemAlturaAtleta() {
        return this.altura;
    }
    obtemNotasAtleta() {
        return this.notas;
    }
    obtemCategoria() {
        if (!this.categoria) {
            this.calculaCategoria();
        }
        return this.categoria;
    }
    obtemImc() {
        if (!this.imc) {
            this.calculaIMC();
        }
        return this.imc;
    }

    obtemMedia() {
        if (this.media === null) {
            this.calculaMediaValida();
        }
        return this.media;
    }
}

const atleta = new Atleta("Cesar Abascal",
    30, 80, 1.70,
    [10, 9.34, 8.42, 10, 7.88]);


console.log("Nome: " + atleta.obtemNomeAtleta());
console.log("Idade: " + atleta.obtemIdadeAtleta());
console.log("Peso: " + atleta.obtemPesoAtleta());
console.log("Altura: " + atleta.obtemAlturaAtleta());
console.log("Notas: " + atleta.obtemNotasAtleta());
console.log("Categoria: " + atleta.obtemCategoria());
console.log("IMC: " + atleta.obtemImc());
console.log("Média Válida: " + atleta.obtemMedia());

