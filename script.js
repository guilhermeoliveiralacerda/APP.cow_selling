let genero_animal = 0;

const botoes_genero = document.querySelectorAll('input[name="genero"]');
const texto_aparecer = document.getElementById('mensagem_genero');

botoes_genero.forEach(botao => {
    botao.addEventListener('change', function(){
        const carta = document.querySelector('.carta');  

        if (this.value === "Macho") {
            texto_aparecer.innerText = "O boi está em jejum?"; 
            genero_animal = 1;
            carta.style.backgroundColor = "#e0f7fa";

        } else {
            texto_aparecer.innerText = "A vaca está em jejum?"; 
            genero_animal = 2;
            carta.style.backgroundColor = "#f4c4d4";

        }
    });
});

let kilo_per_roba = 0;

const botoes_jejum = document.querySelectorAll('input[name="jejum"]');
botoes_jejum.forEach(botao => {
    botao.addEventListener('change', function() {
        if (this.value === "Sim"){
        kilo_per_roba = 1;
    } else {
        kilo_per_roba = 2;
    }

    });
});

const campoPreco = document.getElementById('preco');

campoPreco.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault(); // Evita que a página recarregue
        Calcular_peso();    // Chama a função que ocê já criou
    }
});

    
function Calcular_peso() {
    const peso = parseFloat(document.getElementById('peso').value);
    const preco_arroba = parseFloat(document.getElementById('preco').value);
    const resultadoDiv = document.getElementById('resultado-container');

    let preco_final = 0;
    let arrobas_finais = 0;

    if (genero_animal == 0 || kilo_per_roba == 0){
        alert("Selecione alguma das opções. ");
        return;
    }

    if (genero_animal == 1){
        if (kilo_per_roba == 1){
            preco_final = (peso / 2 / 15) * preco_arroba;
            arrobas_finais = (peso / 2 / 15);

            document.getElementById('res-arrobas').innerText = arrobas_finais.toFixed(2);
            document.getElementById('res-preco').innerText = preco_final.toFixed(2);

        } else if (kilo_per_roba == 2){
        preco_final = ((((peso / 2) - (peso / 2 / 15)) / 15) * preco_arroba);
        arrobas_finais = (((peso / 2) - (peso / 2 / 15)) / 15);

            document.getElementById('res-arrobas').innerText = arrobas_finais.toFixed(2);
            document.getElementById('res-preco').innerText = preco_final.toFixed(2);

        }
    } else if (genero_animal == 2){
        if (kilo_per_roba == 1){
            preco_final = (peso * 0.45 / 15) * preco_arroba;
            arrobas_finais = (peso * 0.45 / 15);

            document.getElementById('res-arrobas').innerText = arrobas_finais.toFixed(2);
            document.getElementById('res-preco').innerText = preco_final.toFixed(2);

        } else if (kilo_per_roba == 2) {
        preco_final = ((((peso * 0.45) - (peso * 0.45 / 15)) / 15) * preco_arroba);
        arrobas_finais = (((peso * 0.45) - (peso * 0.45 / 15)) / 15);

            document.getElementById('res-arrobas').innerText = arrobas_finais.toFixed(2);
            document.getElementById('res-preco').innerText = preco_final.toFixed(2);

        }
    }


            resultadoDiv.style.display = "block";
}


function CalcularRapido() {
    let pesoLido = parseFloat(prompt("Peso vivo do animal? (Kg)", "300"));
    let rendimentoLido = parseFloat(prompt("Rendimento da carcaça? (Ex: 50)", "50"));
    let valorArrobaLido = parseFloat(prompt("Preço da arroba? (R$)", "250"));
    
    // A mágica tá aqui! O 'confirm' abre uma caixa com OK e Cancelar.
    // Se clicar em OK, 'estaEmJejum' vira true. Se Cancelar, vira false.
    let estaEmJejum = confirm("O animal está em JEJUM?\n(OK para Sim / Cancelar para Não)");

    if (isNaN(pesoLido) || isNaN(rendimentoLido) || isNaN(valorArrobaLido)) {
        alert("Ô Lacerda, preenche os números direito, sô!");
        return;
    }

    let carcaca_kg = pesoLido * (rendimentoLido / 100);
    let arrobas_finais = 0;

    // Se 'estaEmJejum' for true (clicou em OK)
    if (estaEmJejum) {
        arrobas_finais = carcaca_kg / 15;
    } 
    // Se for false (clicou em Cancelar)
    else {
        let arrobas_brutas = carcaca_kg / 15;
        let carcaca_com_desconto = carcaca_kg - arrobas_brutas; // Desconto de 1kg por @
        arrobas_finais = carcaca_com_desconto / 15;
    }

    let total = arrobas_finais * valorArrobaLido;

    alert("--- RESULTADO ---\n" +
          "Situação: " + (estaEmJejum ? "Com Jejum" : "Sem Jejum (-1kg/@)") + "\n" +
          "Arrobas: " + arrobas_finais.toFixed(2) + "@\n" +
          "Total: R$ " + total.toFixed(2));
}