let nome = prompt("Digite seu nome: ");
let rendaMensal = prompt("Digite sua renda mensal: ");

while (isNaN(Number(rendaMensal))) {
  rendaMensal = prompt("Digite sua renda mensal: ");
}

let qntDespesas = prompt("Digite a quantidade de despesas: ");

while (isNaN(Number(qntDespesas))) {
  qntDespesas = prompt("Digite a quantidade de despesas: ");
}

if (qntDespesas > 5) {
  qntDespesas = 5;
} else if (qntDespesas < 1) {
  qntDespesas = 1;
}

let somaDespesas = 0;

for (let i = 0; i < qntDespesas; i++) {
  let valor = prompt(`Despesa ${i + 1}: `);

  while (isNaN(Number(valor))) {
    valor = prompt(`Despesa ${i + 1}: `);
  }

  somaDespesas += Number(valor);
}

let classificacao = "";
let sobra = rendaMensal - somaDespesas;

if (somaDespesas > rendaMensal) {
  classificacao = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
  if (sobra > 0.3 * rendaMensal) {
    classificacao = "✅ Ótimo: boa margem de sobra.";
  } else {
    classificacao = "🙂 Ok: dá para melhorar a sobra.";
  }
}

let mensagemFinal = `Nome do usuário: ${nome}\n 
Renda: ${Number(rendaMensal).toFixed(2)}\n
Total de despesas: ${somaDespesas.toFixed(2)}\n
Sobra: ${sobra.toFixed(2)}\n
Mensagem de classificação: ${classificacao}`;

alert(mensagemFinal);
console.log(mensagemFinal);
