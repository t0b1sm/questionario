const perguntas = [
    {
        pergunta: "Qual linguagem é usada para criar páginas web?",
        opcoes: ["HTML", "Python", "C++", "Java"],
        resposta: "HTML",
    },
    {
        pergunta: "Qual propriedad CSS define a cor do texto?",
        opcoes: ["background-color", "color", "border-color", "font-size"],
        resposta: "color",
    },
    {
        pergunta: "Qual biblioteca JavaScript é usada para criar interfaces de usuário interativas?",
        opcoes: ["Vue", "Angular", "React", "jQuery"],
        resposta: "React",
    },
    {
        pergunta: "Qual comando do JavaScript salva dados no navegador de forma persistente?",
        opcoes: ["localStorage", "saveFile", "sessionStorage", "cookie"],
        resposta: "localStorage",
    },
];

let indicePergunta = 0;

const perguntaJS = document.getElementById("pergunta");
const opcoesJS = document.getElementById("opcoes");

function mostrarPergunta(){
    const perguntaAtual = perguntas[indicePergunta];
    perguntaJS.textContent = perguntaAtual.pergunta;
    opcoesJS.innerHTML = "";

    perguntaAtual.opcoes.forEach((opcao) => {
        const buttonJS = document.createElement("button");
        buttonJS.classList.add("opcao");
        buttonJS.textContent = opcao;
        buttonJS.addEventListener("click", () => selecionarOpcao());
        opcoesJS.appendChild(buttonJS);
    });
};

document.addEventListener("DOMContentLoaded", mostrarPergunta);