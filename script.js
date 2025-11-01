// Seleciona os elementos do formularios
const amount = document.getElementById("amount");

// Capturando o evendo deinputpara formatar valor
amount.oninput = () => {
  let value = amount.value.replace(/\D/g, "");

  amount.value = value;
};
