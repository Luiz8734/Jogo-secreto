alert('Boas vindas ao jogo do numero secreto!');

let numeroSecreto = Math.floor(Math.random() * 10 + 1); 
console.log(numeroSecreto);

let chute;
let tentativas = 1;

while (chute != numeroSecreto) {
    chute = Number(prompt('Digite um número entre 1 e 10'));
    if (numeroSecreto == chute) {
        alert(`Parabéns, você acertou o número secreto ${numeroSecreto} com ${tentativas} tentativa(s)!`);
    } else {
        if (chute > numeroSecreto) {
            alert(`O número secreto é menor que ${chute}`);
        } else {
            alert(`O número secreto é maior que ${chute}`);
        }
        tentativas++;
    }
}