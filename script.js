document.addEventListener("DOMContentLoaded",function(){

    const botaoCalcular =
    document.getElementById("calcular");

    botaoCalcular.addEventListener("click",function(){

        const renda= Number(document.getElementById("renda").value) || 0;
        const moradia = Number(document.getElementById("moradia").value) || 0;
        const alimentacao = Number(document.getElementById("alimentacao").value) || 0;
        const transporte = Number(document.getElementById("transporte").value) || 0;
        const energia = Number(document.getElementById("energia").value) || 0;
        const internet = Number(document.getElementById("internet").value) || 0;
        const outros = Number(document.getElementById("outros").value) || 0;

        const total = moradia + alimentacao + transporte + energia + internet + outros;

        const resultadoTotal =
        document.getElementById("total");
        resultadoTotal.textContent = total.toLocaleString("pt-BR", {
            style:"currency",
            currency: "BRL"
        });

        const mensagem = document.getElementById("mensagem");

        if (renda <= 0) {
            mensagem.textContent = "informe uma renda mensal válida para análise";
            mensagem.style.color = "red";
            return;
        }

        const percentual = (total / renda) *100; 

        if (percentual <= 70) {
            mensagem.textContent = "Situação saudável! Você está dentro de um bom limite de gastos.";
            mensagem.style.color = "green";
        } else if(percentual <= 90) {
            mensagem.textContent = "Atenção!! Seus gastos estão altos, cuidado com imprevistos.";
            mensagem.style.color = "orange";
        } else {
            mensagem.textContent = "Alerta!! Seus gastos ultrapassam sua renda!";
            mensagem.style.color = "red";
        }
    })
}) 

    