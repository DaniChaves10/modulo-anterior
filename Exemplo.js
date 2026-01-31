document.getElementById("calcular").addEventListener("click", function () {
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const resultadoIMC = document.getElementById("resultado-imc");
    const classificacaoIMC = document.getElementById("classificacao-imc");
  
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
      resultadoIMC.textContent = "Por favor, insira valores válidos.";
      classificacaoIMC.textContent = "";
      return;
    }
  
    const imc = peso / (altura * altura);
    resultadoIMC.textContent = `Seu IMC é: ${imc.toFixed(2)}`;
  
    let classificacao = "";
  
    if (imc < 18.5) {
      classificacao = "Abaixo do peso";
    } else if (imc < 24.9) {
      classificacao = "Peso normal";
    } else if (imc < 29.9) {
      classificacao = "Sobrepeso";
    } else if (imc < 34.9) {
      classificacao = "Obesidade grau 1";
    } else if (imc < 39.9) {
      classificacao = "Obesidade grau 2";
    } else {
      classificacao = "Obesidade grau 3 (mórbida)";
    }
  
    classificacaoIMC.textContent = `Classificação: ${classificacao}`;
  });
  