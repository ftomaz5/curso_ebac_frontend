// Usuário do GitHub que será exibido
const usuario = 'ftomaz5';

const elementos = {
    avatar: document.getElementById('avatar'),
    nome: document.getElementById('name'),
    username: document.getElementById('username'),
    repos: document.getElementById('repos'),
    seguidores: document.getElementById('followers'),
    seguindo: document.getElementById('following'),
    link: document.getElementById('link')
};

function mostrarErro(mensagem) {
    elementos.nome.textContent = 'Não foi possível carregar o perfil';

    const aviso = document.createElement('p');
    aviso.className = 'error-message';
    aviso.textContent = mensagem;
    elementos.link.insertAdjacentElement('beforebegin', aviso);
}

async function carregarPerfil() {
    try {
        const resposta = await fetch(`https://api.github.com/users/${usuario}`);

        if (!resposta.ok) {
            throw new Error(`Erro ${resposta.status} ao buscar o usuário "${usuario}".`);
        }

        const dados = await resposta.json();

        elementos.avatar.src = dados.avatar_url;
        elementos.nome.textContent = dados.name || dados.login;
        elementos.username.textContent = `@${dados.login}`;
        elementos.repos.textContent = dados.public_repos;
        elementos.seguidores.textContent = dados.followers;
        elementos.seguindo.textContent = dados.following;
        elementos.link.href = dados.html_url;
    } catch (erro) {
        console.error(erro);
        mostrarErro(erro.message);
    }
}

document.addEventListener('DOMContentLoaded', carregarPerfil);
