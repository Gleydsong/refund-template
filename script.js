// Seleciona os elementos do formularios
const form = document.querySelector("form");
const amount = document.getElementById("amount");
const expense = document.getElementById("expense");
const category = document.getElementById("category");

// Seleciona o elemento da lista de despesas.
const expenseList = document.querySelector("ul");
const expensesQuantity = document.querySelector("aside header p span");

// Capturando o evendo deinputpara formatar valor
amount.oninput = () => {
  let value = amount.value.replace(/\D/g, "");

  // Transforma o valor em centavos
  value = Number(value) / 100;

  amount.value = formatCurrencyBRL(value);
};

function formatCurrencyBRL(value) {
  //formata o valor para moeda brasileira
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  // Retirna o valor formatado.
  return value;
}
// Captura o evento de submit no formulário, para obter os valores.
form.onsubmit = (event) => {
  event.preventDefault();

  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  };
  // Chama a função para adicionar a nova despesa.
  expreseAdd(newExpense);
};
// Adiciona um novo item na lista de despesas.
function expreseAdd(newExpense) {
  try {
    // Cria o elemento para adicionar na lista de despesas.
    const expenseItem = document.createElement("li");
    expenseItem.classList.add("expense");

    // Cria um icone da categoria
    const expenseIcon = document.createElement("img");
    expenseIcon.setAttribute("src", `./img/${newExpense.category_id}.svg`);
    expenseIcon.setAttribute("alt", newExpense.category_name);

    // Cria a informação da despesa
    const expenseInfo = document.createElement("div");
    expenseInfo.classList.add("expense-info");

    // Cria o nome da despesa
    const expenseName = document.createElement("strong");
    expenseName.textContent = newExpense.expense;

    // Cria a categoria da despesa
    const expenseCategory = document.createElement("span");
    expenseCategory.textContent = newExpense.category_name;

    // Adciona name e categoria ao expenseInfo
    expenseInfo.append(expenseName, expenseCategory);

    // Cria o valor da despesa
    const expenseAmount = document.createElement("span");
    expenseAmount.classList.add("expense-amount");
    expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount
      .toUpperCase()
      .replace("R$", "")
      .trim()}`;

    // Cria o icone de remover
    const removeIcon = document.createElement("img");
    removeIcon.classList.add("remove-icon");
    removeIcon.setAttribute("src", "./img/remove.svg");
    removeIcon.setAttribute("alt", "Remover despesa");

    //Adiciona as informações da despesa ao item da lista.
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);

    expenseList.append(expenseItem);
    updateTotals();
  } catch (error) {
    alert("Erro ao adicionar despesa. Por favor, tente novamente.");
    console.log(error);
  }
}

//Atualiza os totais ]
function updateTotals() {
  try {
    //recupera todos os itens (li) da lista (ul)
    const items = expenseList.children;

    //Atualiza a quatidade de itens da lista.
    expensesQuantity.textContent = `${items.length} ${
      items.length > 1 ? "despesa" : "despesas"
    }`;
  } catch (error) {
    console.log(error);
    alert("Erro ao atualizar totais. Por favor, tente novamente.");
  }
}
