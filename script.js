const botaoCurtir = document.querySelector("#curtir");
const contador = document.querySelector("#contador");
const botaoTema = document.querySelector("#tema");

let curtidas = 0;

botaoCurtir.addEventListener("click", () => {

    curtidas ++;
    contador.textContent = curtidas;
})
