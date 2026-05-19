// Classe generica que representa um herói de uma aventura
class Hero {
  // Propriedades da classe
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  // Método atacar que exibe a mensagem conforme o tipo do herói
  atacar() {
    let ataque;

    // Estrutura de decisão para determinar o tipo de ataque
    switch (this.tipo.toLowerCase()) {
      case "mago":
        ataque = "usou magia";
        break;
      case "guerreiro":
        ataque = "usou espada";
        break;
      case "monge":
        ataque = "usou artes marciais";
        break;
      case "ninja":
        ataque = "usou shuriken";
        break;
      default:
        ataque = "usou um ataque desconhecido";
        break;
    }

    // Exibir a mensagem concatenada
    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

// Exemplos de uso da classe
console.log("=== HERÓIS EM AÇÃO ===\n");

// Criando instâncias (objetos) da classe Hero
const heroi1 = new Hero("Gandalf", 100, "mago");
const heroi2 = new Hero("Arturo", 40, "guerreiro");
const heroi3 = new Hero("Shaolin", 35, "monge");
const heroi4 = new Hero("Hayabusa", 30, "ninja");

// Chamando o método atacar de cada herói
heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
heroi4.atacar();

console.log("\n=== TESTE COM LAÇO DE REPETIÇÃO ===\n");

// Usando laço de repetição para demonstrar múltiplos ataques
const herois = [heroi1, heroi2, heroi3, heroi4];

for (let i = 0; i < herois.length; i++) {
  console.log(`${herois[i].nome} (${herois[i].idade} anos) - Tipo: ${herois[i].tipo}`);
  herois[i].atacar();
  console.log();
}
