var inputNumero = document.getElementById("input-numero");
const tabelaHistoricoContas = document.getElementById("tabela-historico-contas");

const injetarValor = (valor) => {
    if(inputNumero.value === "") inputNumero.value = valor.value;
    else inputNumero.value += valor.value;
};

const apagarTudo = () => {
    inputNumero.value = "";
};

const apagarApenasUm = () => {
    inputNumero.value = inputNumero.value.slice(0, -1);
};

const numeroNegativoPositivo = () => {
    if(inputNumero.value.includes("+") || (Math.sign(inputNumero.value) === 1 && inputNumero.value.includes("-")) || inputNumero.value.includes("*")) return;
        var numero = inputNumero.value.replace(",", ".");
        if(Math.sign(numero) === 1)
            inputNumero.value = numero * -1;
        else
            inputNumero.value = Math.abs(numero);
};

const realizarCalculo = () => {
  try {
    let expr = inputNumero.value.replace(/,/g, ".").trim();

    if (!/^[0-9+\-*/().\s]+$/.test(expr)) {
      inputNumero.value = "Erro";
      return;
    }

    const resultado = Function(`"use strict"; return (${expr})`)();

    const rounded = Math.round((resultado + Number.EPSILON) * 1e12) / 1e12;

    inputNumero.value = String(rounded).replace(".", ",");

    montarTabela(expr, resultado);
  } catch (e) {
    inputNumero.value = "Erro";
    console.log(e)
  }
};

const montarTabela = (expressao, resultado) => {
  let tabela = document.querySelector("#tabela-historico-contas table");

  if (!tabela) {
    tabela = document.createElement("table");

    const thead = document.createElement("thead");
    const cabecalho = document.createElement("tr");

    const th1 = document.createElement("th");
    th1.textContent = "Histórico de contas";

    const th2 = document.createElement("th");
    th2.textContent = "Resultado";

    const th3 = document.createElement("th");
    th3.textContent = "Ação";

    cabecalho.appendChild(th1);
    cabecalho.appendChild(th2);
    cabecalho.appendChild(th3);
    thead.appendChild(cabecalho);
    tabela.appendChild(thead);

    const tbody = document.createElement("tbody");
    tabela.appendChild(tbody);

    tabelaHistoricoContas.appendChild(tabela);
  }

  // Adiciona nova linha
  const tbody = tabela.querySelector("tbody");
  const linha = document.createElement("tr");

  // Expressão
  const td1 = document.createElement("td");
  td1.textContent = expressao.replace(/\./g, ",");
  linha.appendChild(td1);

  // Resultado
  const td2 = document.createElement("td");
  td2.textContent = String(resultado).replace(".", ",");
  linha.appendChild(td2);

  // Botão remover
  const td3 = document.createElement("td");
  const btnRemover = document.createElement("button");
  btnRemover.textContent = "Remover";
  btnRemover.onclick = () => linha.remove();
  td3.appendChild(btnRemover);
  linha.appendChild(td3);

  tbody.appendChild(linha);
};
