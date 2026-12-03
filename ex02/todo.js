
const formulario = document.getElementById("formTarefa");
const campoTarefa = document.getElementById("novaTarefa");
const listaTarefas = document.getElementById("listaTarefas");

// Recuperar tarefas guardadas
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// Guardar tarefas no navegador
function guardarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Mostrar todas as tarefas
function mostrarTarefas() {
    listaTarefas.innerHTML = "";

    tarefas.forEach(function(tarefa, indice) {

        const item = document.createElement("li");

        if (tarefa.concluida) {
            item.classList.add("concluida");
        }

        const texto = document.createElement("span");
        texto.textContent = tarefa.nome;

        const acoes = document.createElement("div");
        acoes.classList.add("acoes");

        // Botão concluir
        const botaoConcluir = document.createElement("button");
        botaoConcluir.textContent = tarefa.concluida ? "Reabrir" : "Concluir";

        botaoConcluir.addEventListener("click", function() {
            tarefas[indice].concluida = !tarefas[indice].concluida;
            guardarTarefas();
            mostrarTarefas();
        });

        // Botão editar
        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";
        botaoEditar.classList.add("editar");

        botaoEditar.addEventListener("click", function() {
            const novoNome = prompt("Edita a tua tarefa:", tarefa.nome);

            if (novoNome !== null && novoNome.trim() !== "") {
                tarefas[indice].nome = novoNome.trim();
                guardarTarefas();
                mostrarTarefas();
            }
        });

        // Botão eliminar
        const botaoEliminar = document.createElement("button");
        botaoEliminar.textContent = "Eliminar";
        botaoEliminar.classList.add("eliminar");

        botaoEliminar.addEventListener("click", function() {
            const confirmar = confirm("Tens a certeza que queres eliminar esta tarefa?");

            if (confirmar) {
                tarefas.splice(indice, 1);
                guardarTarefas();
                mostrarTarefas();
            }
        });

        acoes.appendChild(botaoConcluir);
        acoes.appendChild(botaoEditar);
        acoes.appendChild(botaoEliminar);

        item.appendChild(texto);
        item.appendChild(acoes);

        listaTarefas.appendChild(item);
    });
}

// Adicionar nova tarefa
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nomeTarefa = campoTarefa.value.trim();

    if (nomeTarefa === "") {
        alert("Escreve uma tarefa!");
        return;
    }

    tarefas.push({
        nome: nomeTarefa,
        concluida: false
    });

    guardarTarefas();
    mostrarTarefas();

    campoTarefa.value = "";
    campoTarefa.focus();
});

// Mostrar tarefas ao abrir a página
mostrarTarefas();
