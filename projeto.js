function mostrarSecao(secao, event) {
    document.querySelectorAll(".pagina").forEach(p => p.style.display = "none");
    document.getElementById(secao).style.display = "block";

    document.querySelectorAll(".navbar a").forEach(link => link.removeAttribute("id"));
    event.target.id = "selecionado";


    if (window.innerWidth <= 768) document.getElementById("navbar").classList.remove("active");
}


function formatarPeso(valor) {
    return valor >= 1000 ? (valor / 1000).toFixed(2) + " kg" : valor + " g";
}

function calcularConsumo() {
    const homens = parseInt(document.getElementById("homensConsumo").value) || 0;
    const mulheres = parseInt(document.getElementById("mulheresConsumo").value) || 0;
    const criancas = parseInt(document.getElementById("criancasConsumo").value) || 0;
    const consumoDia = homens * 100 + mulheres * 70 + criancas * 50;

    document.getElementById("resultadoConsumo").innerHTML = `
        <p><b>Diário:</b> ${formatarPeso(consumoDia)}</p>
        <p><b>Semanal:</b> ${formatarPeso(consumoDia*7)}</p>
        <p><b>Mensal:</b> ${formatarPeso(consumoDia*30)}</p>
    `;
}

function removerConsumo() {
    document.getElementById("resultadoConsumo").innerHTML = "";
    document.getElementById("homensConsumo").value = "";
    document.getElementById("mulheresConsumo").value = "";
    document.getElementById("criancasConsumo").value = "";
}

function calcularChurrasco() {
    const homens = parseInt(document.getElementById("homensChurrasco").value) || 0;
    const mulheres = parseInt(document.getElementById("mulheresChurrasco").value) || 0;
    const criancas = parseInt(document.getElementById("criancasChurrasco").value) || 0;
    const churrascoDia = homens * 400 + mulheres * 300 + criancas * 150;

    document.getElementById("resultadoChurrasco").innerHTML = `
        <p><b>Diário:</b> ${formatarPeso(churrascoDia)}</p>
        <p><b>Semanal:</b> ${formatarPeso(churrascoDia*7)}</p>
        <p><b>Mensal:</b> ${formatarPeso(churrascoDia*30)}</p>
    `;
}

function removerChurrasco() {
    document.getElementById("resultadoChurrasco").innerHTML = "";
    document.getElementById("homensChurrasco").value = "";
    document.getElementById("mulheresChurrasco").value = "";
    document.getElementById("criancasChurrasco").value = "";
}


function abrirCadastro() {
    document.getElementById("cadastroModal").style.display = "block";
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    if (usuario) {
        document.getElementById("nome").value = usuario.nome;
        document.getElementById("email").value = usuario.email;
        document.getElementById("telefone").value = usuario.telefone;
        document.getElementById("btnRemoverCadastro").style.display = "inline-block";
    }
}

function fecharCadastro() {
    document.getElementById("cadastroModal").style.display = "none";
}

function salvarCadastro() {
    const usuario = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        telefone: document.getElementById("telefone").value
    };
    localStorage.setItem("usuario", JSON.stringify(usuario));
    mostrarDadosUsuario();
    document.getElementById("btnRemoverCadastro").style.display = "inline-block";
    fecharCadastro();
}

function removerCadastro() {
    localStorage.removeItem("usuario");
    mostrarDadosUsuario();
    fecharCadastro();
}

function mostrarDadosUsuario() {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    const container = document.getElementById("dadosUsuario");
    if (usuario) {
        container.innerHTML = `<h3>Usuário Cadastrado:</h3>
        <p><b>Nome:</b> ${usuario.nome}</p>
        <p><b>Email:</b> ${usuario.email}</p>
        <p><b>Telefone:</b> ${usuario.telefone}</p>`;
    } else container.innerHTML = "<p>Nenhum usuário cadastrado.</p>";
}


const carnes = [
    { nome: "Alcatra", tipo: "Bovina", pecas: "Alcatra inteira", classificacao: "Nobre" },
    { nome: "Picanha", tipo: "Bovina", pecas: "Picanha inteira", classificacao: "Nobre" },
    { nome: "Maminha", tipo: "Bovina", pecas: "Maminha inteira", classificacao: "Nobre" },
    { nome: "Filé Mignon", tipo: "Bovina", pecas: "Filé Mignon inteiro", classificacao: "Nobre" },
    { nome: "Costela", tipo: "Bovina", pecas: "Costela em tiras", classificacao: "Segunda" },
    { nome: "Contra-Filé", tipo: "Bovina", pecas: "Peça", classificacao: "Primeira" },
    { nome: "Lombo", tipo: "Suína", pecas: "Lombo inteiro", classificacao: "Nobre" },
    { nome: "Pernil", tipo: "Suína", pecas: "Pernil inteiro", classificacao: "Segunda" },
    { nome: "Linguiça", tipo: "Suína", pecas: "Linguiça em rodelas", classificacao: "Processada" },
    { nome: "Coxa de frango", tipo: "Frango", pecas: "Coxa", classificacao: "Pequeno corte" },
    { nome: "Peito de frango", tipo: "Frango", pecas: "Peito", classificacao: "Filé" },
    { nome: "Asa de frango", tipo: "Frango", pecas: "Asa", classificacao: "Pequeno corte" },
    { nome: "Salmão", tipo: "Peixe", pecas: "Filé ou postas", classificacao: "Nobre" },
    { nome: "Tilápia", tipo: "Peixe", pecas: "Filé ou postas", classificacao: "Comum" },
    { nome: "Bacalhau", tipo: "Peixe", pecas: "Filé ou postas", classificacao: "Nobre" }
];

const tabela = document.querySelector("#tabelaCarnes tbody");
carnes.forEach(carne => {
    const linha = document.createElement("tr");
    linha.innerHTML = `<td>${carne.nome}</td><td>${carne.tipo}</td><td>${carne.pecas}</td><td>${carne.classificacao}</td>`;
    tabela.appendChild(linha);
});

function pesquisarCarne() {
    const query = document.getElementById("Consultar").value.toLowerCase();
    const lista = document.getElementById("listaCarnes");
    const btnRemover = document.getElementById("btnRemoverPesquisa");
    lista.innerHTML = "";

    const resultado = carnes.filter(c =>
        c.nome.toLowerCase().includes(query) ||
        c.tipo.toLowerCase().includes(query) ||
        c.classificacao.toLowerCase().includes(query)
    );

    if (resultado.length === 0) {
        lista.innerHTML = "<p>Nenhuma carne encontrada.</p>";
        btnRemover.disabled = true;
        return;
    }

    resultado.forEach(c => {
        const div = document.createElement("div");
        div.classList.add("card");
        div.innerHTML = `<b>Nome:</b> ${c.nome}<br><b>Tipo:</b> ${c.tipo}<br><b>Pedaços:</b> ${c.pecas}<br><b>Classificação:</b> ${c.classificacao}`;
        lista.appendChild(div);
    });

    btnRemover.disabled = false;
}

function removerPesquisa() {
    document.getElementById("listaCarnes").innerHTML = "";
    document.getElementById("Consultar").value = "";
    document.getElementById("btnRemoverPesquisa").disabled = true;
}


function iniciarContador() {
    let fim = localStorage.getItem("fimTrial");
    if (!fim) {
        fim = new Date().getTime() + (3 * 24 * 60 * 60 * 1000);
        localStorage.setItem("fimTrial", fim);
    }

    const timer = setInterval(() => {
        const agora = new Date().getTime();
        const distancia = fim - agora;
        if (distancia <= 0) {
            document.getElementById("contador").innerText = "Expirado";
            clearInterval(timer);
            return;
        }
        const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((distancia % (1000 * 60)) / 1000);
        document.getElementById("contador").innerText = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
    }, 1000);
}


const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");

hamburger.addEventListener("click", () => {
    navbar.classList.toggle("active");
});


document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        if (window.innerWidth <= 768) navbar.classList.remove("active");
    });
});


window.onload = () => {
    mostrarDadosUsuario();
    iniciarContador();
};