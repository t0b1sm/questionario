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
let pontuacao = 0

const perguntaJS = document.getElementById("pergunta");
const opcoesJS = document.getElementById("opcoes");
const containerResultadoJS = document.getElementById("container-resultado");
const containerQuestoesJS = document.getElementById("container-questoes");
const pontuacaoJS = document.getElementById("pontuacao");
const rankingJS = document.getElementById("ranking");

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

function selecionarOpcao(opcao){
    const correta = perguntas[indicePergunta].resposta;

    if (correta === opcao) {
        pontuacao++;
    }

    indicePergunta++

    if (indicePergunta < perguntas.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    containerQuestoesJS.classList.add("escondido")
    containerResultadoJS.classList.remove("escondido");
    pontuacaoJS.textContent = `Você acertou ${pontuacao} de ${pontuacao.length} perguntas`

    salvarRanking();
    mostrarRanking();
}

salvarRanking(pontos){
    const ranking = JSON.parse(localStorage.getItem("ranking")) || [];
    ranking.push(pontos);
    localStorage.setItem("ranking", JSON.stringify(ranking));
}

mostrarRanking(){
    const ranking = JSON.parse(localStorage.getItem("ranking")) || [];
    rankingJS.innerHTML = "";
    ranking.forEach((pontuacao, index) => {
        const li = document.getElementById("li");
        li.textContent = `Tentativa ${li +1}: ${pontuacao}: pontos`;
        rankingJS.appendChild(li);
    })
}

document.addEventListener("DOMContentLoaded", mostrarPergunta);