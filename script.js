let cardContainer = document.querySelector ("card-container");
let dados = [];

async function inicarBusca() {
    let resposta = await fetch ("data.json");
console.log(resposta)
}
function renderizarCards(dados) {
    for (let dado of dados) {
        let article = document.createElement ("article");
        article.classList.add ("card");
        article.innerHTML = 
        `<h2>Meu Primeiro Projeto</h2>`
    }