
const campoLetra = document.getElementById("letra");
const campoNumero = document.getElementById("numero");
const letraAnimada = document.getElementById("letraAnimada");

const botaoMagia = document.getElementById("magia");
const botaoResetar = document.getElementById("resetar");

let temporizadorMostrar;
let temporizadorOcultar;

// Truque de magia
botaoMagia.addEventListener("click", function () {

    const letra = campoLetra.value.trim();
    const numero = Number(campoNumero.value);

    if (letra === "" || campoNumero.value === "") {
        alert("Preencha os dois campos!");
        return;
    }

    if (!/^[a-zA-Z]$/.test(letra)) {
        alert("Digite apenas uma letra!");
        return;
    }

    if (!Number.isInteger(numero) || numero < 1) {
        alert("Digite um número inteiro positivo!");
        return;
    }

    // Parar animação anterior
    clearTimeout(temporizadorMostrar);
    clearTimeout(temporizadorOcultar);

    let contador = 0;

    // Utilizar a mesma letra digitada
    letraAnimada.textContent = letra;

    // Esconder a letra original do input
    campoLetra.parentElement.classList.add("animando");

    letraAnimada.style.opacity = "0";

    function movimentar() {

        // A letra desaparece
        letraAnimada.style.opacity = "0";

        temporizadorMostrar = setTimeout(function () {

            const largura = campoLetra.clientWidth;
            const larguraLetra = letraAnimada.offsetWidth;

            const limite = largura - larguraLetra - 24;

            // Nova posição aleatória dentro do input
            const posicao = 12 + Math.random() * Math.max(0, limite);

            letraAnimada.style.left = posicao + "px";

            // A letra aparece na nova posição
            letraAnimada.style.opacity = "1";

            contador++;

            temporizadorOcultar = setTimeout(function () {

                letraAnimada.style.opacity = "0";

                if (contador < numero) {
                    movimentar();
                }

            }, 700);

        }, 250);
    }

    movimentar();

});

// Botão Resetar
botaoResetar.addEventListener("click", function () {

    clearTimeout(temporizadorMostrar);
    clearTimeout(temporizadorOcultar);

    campoLetra.value = "";
    campoNumero.value = "";

    letraAnimada.textContent = "";
    letraAnimada.style.opacity = "0";

    campoLetra.parentElement.classList.remove("animando");

});
