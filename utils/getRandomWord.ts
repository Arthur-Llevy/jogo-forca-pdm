const words: string[] = [
  "abacaxi",
  "computador",
  "elefante",
  "girassol",
  "montanha",
  "bicicleta",
  "astronauta",
  "borboleta",
  "cachorro",
  "dinossauro",
  "escola",
  "foguete",
  "guitarra",
  "hipopotamo",
  "internet",
  "janela",
  "kiwi",
  "lousa",
  "macaco",
  "navio",
  "ocelote",
  "pinguim",
  "quadro",
  "robô",
  "sapato",
  "tigre",
  "urso",
  "violino",
  "xadrez",
  "zebra"
];

export const getRandomWord = (): string => { 
    const index = Math.floor(Math.random() * words.length); 
    return words[index];
}