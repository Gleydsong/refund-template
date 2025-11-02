// Armazena a lista de despesas
let allExpenses = [];

// Seleciona os elementos do formulário
const form = document.querySelector("form");
const amountInput = document.getElementById("amount");
const expenseInput = document.getElementById("expense");
const categorySelect = document.getElementById("category");

// Seleciona os elementos da lista
const expenseList = document.querySelector("ul");
const expensesTotal = document.querySelector("aside header h2");
const expenseQuantity = document.querySelector("aside header p span");

// Formata o valor do input para BRL
amountInput.addEventListener("input", () => {
  let value = amountInput.value.replace(/\D/g, "");
  value = Number(value) / 100;
  amountInput.value = formatCurrencyBRL(value);
});

// Formata um número para a moeda BRL
function formatCurrencyBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Adiciona uma nova despesa
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const newExpense = {
    id: new Date().getTime(),
    expense: expenseInput.value,
    category_id: categorySelect.value,
    category_name: categorySelect.options[categorySelect.selectedIndex].text,
    amount: parseFloat(
      amountInput.value.replace("R$", "").replace(".", "").replace(",", ".")
    ),
    created_at: new Date(),
  };

  allExpenses.push(newExpense);
  renderExpenses();
  formClear();
  updateTotals();
});

// Renderiza a lista de despesas
function renderExpenses() {
  expenseList.innerHTML = "";

  allExpenses.forEach((expense) => {
    const expenseItem = document.createElement("li");
    expenseItem.classList.add("expense");
    expenseItem.dataset.id = expense.id;

    const expenseIcon = document.createElement("img");
    expenseIcon.src = `img/${expense.category_id}.svg`;
    expenseIcon.alt = expense.category_name;

    const expenseInfo = document.createElement("div");
    expenseInfo.classList.add("expense-info");

    const expenseName = document.createElement("strong");
    expenseName.textContent = expense.expense;

    const expenseCategory = document.createElement("span");
    expenseCategory.textContent = expense.category_name;

    expenseInfo.append(expenseName, expenseCategory);

    const expenseAmount = document.createElement("span");
    expenseAmount.classList.add("expense-amount");
    expenseAmount.innerHTML = `<small>R$</small>${formatCurrencyBRL(
      expense.amount
    )
      .toUpperCase()
      .replace("R$", "")}`;

    const removeIcon = document.createElement("img");
    removeIcon.classList.add("remove-icon");
    removeIcon.src = "img/remove.svg";
    removeIcon.alt = "Remover";

    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);
    expenseList.append(expenseItem);
  });
}

// Atualiza os totais
function updateTotals() {
  const total = allExpenses.reduce((acc, expense) => acc + expense.amount, 0);

  expenseQuantity.textContent = `${allExpenses.length} ${
    allExpenses.length > 1 ? "despesas" : "despesa"
  }`;

  const symbolBrl = document.createElement("small");
  symbolBrl.textContent = "R$";

  expensesTotal.innerHTML = "";
  expensesTotal.append(
    symbolBrl,
    formatCurrencyBRL(total).toUpperCase().replace("R$", "")
  );
}

// Remove uma despesa
expenseList.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-icon")) {
    const item = event.target.closest(".expense");
    const id = Number(item.dataset.id);

    allExpenses = allExpenses.filter((expense) => expense.id !== id);
    renderExpenses();
    updateTotals();
  }
});

// Limpa o formulário
function formClear() {
  expenseInput.value = "";
  categorySelect.value = "";
  amountInput.value = "";
  expenseInput.focus();
}
