# 🏅 Projeto: Dados de Atletas

Aplicação desenvolvida em **JavaScript** com o objetivo de receber informações de um atleta, calcular parâmetros físicos e classificatórios, e exibir os resultados de forma organizada no console.

Este projeto foi criado com foco em **orientação a objetos**, organização de código e boas práticas.

---

## 📌 Objetivo

Desenvolver uma classe `Atleta` capaz de:

- Armazenar informações pessoais e notas
- Calcular a **categoria** do atleta com base na idade
- Calcular o **IMC (Índice de Massa Corporal)**
- Calcular a **média válida** das notas
- Exibir todas as informações calculadas

---

## 🧠 Conceitos aplicados

- Programação Orientada a Objetos (POO)
- Métodos e atributos de classe
- Manipulação de arrays
- Ordenação numérica
- Cálculos matemáticos
- Organização de projeto no GitHub

---

## 📋 Estrutura da Classe

A classe `Atleta` recebe os seguintes atributos:

- `nome`
- `idade`
- `peso`
- `altura`
- `notas`

### Métodos implementados

- `calculaCategoria()`
- `calculaIMC()`
- `calculaMediaValida()`
- `obtemNomeAtleta()`
- `obtemIdadeAtleta()`
- `obtemPesoAtleta()`
- `obtemAlturaAtleta()`
- `obtemNotasAtleta()`
- `obtemCategoria()`
- `obtemIMC()`
- `obtemMediaValida()`

---

## 📊 Regras de Negócio

### 🏷 Categoria por idade

- **Infantil:** 9 a 11 anos  
- **Juvenil:** 12 e 13 anos  
- **Intermediário:** 14 e 15 anos  
- **Adulto:** 16 a 30 anos  
- **Sem categoria:** demais idades  

---

### ⚖️ Cálculo do IMC

IMC = peso / (altura * altura)

---

### 📈 Cálculo da Média Válida

1. Ordena as notas em ordem crescente  
2. Remove a menor e a maior nota  
3. Calcula a média das três notas restantes  

---

## 🧪 Exemplo de Uso

```javascript
const atleta = new Atleta(
  "Cesar Abascal",
  30,
  80,
  1.70,
  [10, 9.34, 8.42, 10, 7.88]
);

console.log("Nome:", atleta.obtemNomeAtleta());
console.log("Idade:", atleta.obtemIdadeAtleta());
console.log("Peso:", atleta.obtemPesoAtleta());
console.log("Altura:", atleta.obtemAlturaAtleta());
console.log("Notas:", atleta.obtemNotasAtleta());
console.log("Categoria:", atleta.obtemCategoria());
console.log("IMC:", atleta.obtemIMC());
console.log("Média válida:", atleta.obtemMediaValida());
```

---

## 💻 Como Executar o Projeto

1. Clone o repositório:

```bash
git clone https://github.com/seuusuario/dados-atletas
```

2. Acesse a pasta do projeto:

```bash
cd dados-atletas
```

3. Execute com Node.js:

```bash
node dados-atletas.js
```

---

## 📁 Estrutura do Repositório

```
dados-atletas/
│
├── dados-atletas.js
└── README.md
```

---

## 🚀 Possíveis Melhorias Futuras

- Cadastro de múltiplos atletas
- Validação de dados de entrada
- Interface web
- Persistência em banco de dados
- Exportação em JSON

---

## 👨‍💻 Autor

Victor Laranjeira  
Estudante de Análise e Desenvolvimento de Sistemas 