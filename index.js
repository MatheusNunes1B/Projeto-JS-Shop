const form = document.getElementById("formCheckout");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Pegando valores do formulário (String)
  const inputPreco = document.getElementById("inputPreco").value;
  const inputQtd = document.getElementById("inputQtd").value;
  const inputCupom = document.getElementById("inputCupom").checked;

  // Conversão de tipos
  const preco = parseFloat(inputPreco);      // String → Number decimal
  const quantidade = parseInt(inputQtd);     // String → Number inteiro
  const cupom = Boolean(inputCupom);         // checkbox → Boolean

  // Verificação de erro: NaN
  if (isNaN(preco) || isNaN(quantidade)) {
    const resultadoDiv = document.getElementById("resultado");
    resultadoDiv.classList.remove("hidden");
    resultadoDiv.innerHTML = `
      <p class="text-red-600 font-bold text-lg">
        Erro: Preço ou quantidade inválidos! Insira apenas números.
      </p>
    `;
    console.error("Erro de entrada: preço ou quantidade não é um número.", {
      preco, quantidade
    });
    return; // Para execução
  }

  // Cálculo do subtotal
  const subtotal = preco * quantidade;

  // Aplicação do desconto
  const total = cupom ? subtotal * 0.9 : subtotal;

  // Formatação para moeda (R$)
  const formatarMoeda = (valor) => {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  };

  // Mostrar resultado no site
  const resultadoDiv = document.getElementById("resultado");
  resultadoDiv.classList.remove("hidden");
  resultadoDiv.innerHTML = `
    <p class="mb-2">
      Subtotal: <span class="font-semibold text-gray-800">${formatarMoeda(subtotal)}</span>
    </p>
    <p class="text-xl font-bold text-green-600">
      Valor Final: <span>${formatarMoeda(total)}</span>
    </p>
  `;

  // Mostrar resultado no console
  console.log("=== Checkout Inteligente ===");
  console.log("Preço (Number):", preco);
  console.log("Quantidade (Number):", quantidade);
  console.log("Cupom aplicado (Boolean):", cupom);
  console.log("Subtotal:", formatarMoeda(subtotal));
  console.log("Valor Final:", formatarMoeda(total));
});