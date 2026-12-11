const botaoCurtir = document.querySelector("#curtir");
const contador = document.querySelector("#contador");
const botaoTema = document.querySelector("#tema");

let curtidas = 0;

botaoCurtir.addEventListener("click", () => {

    curtidas ++;
    contador.textContent = curtidas;
})

botaoTema.addEventListener("click" , () => {

    document.body.classList.toggle("escuro");
    const escuro = document.body.classList.contains("escuro");
    botaoTema.textContent = escuro ? "Modo Claro" : "Modo Escuro";
})
