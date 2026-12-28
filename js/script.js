
function atualizarStatus() {

    const agora = new Date();

    const dia = agora.getDay();
    const hora = agora.getHours();
    const minuto = agora.getMinutes();

    const horarioAtual = hora * 60 + minuto;

    const abertura = 18 * 60;
    const fechamento = 23 * 60 + 30;

    const diaPermitido = dia !== 1;

    const aberto =
        diaPermitido &&
        horarioAtual >= abertura &&
        horarioAtual < fechamento;

    const status = document.getElementById('status');

    const texto = document.getElementById('status-texto');

    if (aberto) {

        status.classList.add('aberto');
        status.classList.remove('fechado');

        texto.textContent = '🔥 Aberto agora';

    } else {

        status.classList.add('fechado');
        status.classList.remove('aberto');

        texto.textContent = 'Fechado no momento';

    }
}

atualizarStatus();

setInterval(atualizarStatus, 1000);

const configuracao = {
    
    telefone: '5581999864661',
    
    instagram: 'https://www.instagram.com/zero1_pizzaria/',

    tiktok: '',

    cardapio: 'https://menudireto.com/zero1-pizzaria/?d=cardapio&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAb21jcAWbh-1leHRuA2FlbQIxMQBwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp4WoiWSVrcKE0tGZzrOusoTvL6ARES_e5GaOWTovl7RONeZQv1b32hYVwILR_aem_7ll_MLdnvZXWTOoUxxnPSA',

    promocoes: '',

    avaliacao: '',

    site: ''

};

const mensagem = encodeURIComponent(
    'Olá! Vim pelo link da bio e gostaria de fazer um pedido.'
);

const links = {

    whatsapp: configuracao.telefone
        ? `https://wa.me/${configuracao.telefone}?text=${mensagem}`
        : '',

    telefone: configuracao.telefone
        ? `tel:+${configuracao.telefone}`
        : '',

    instagram: configuracao.instagram,

    tiktok: configuracao.tiktok,

    cardapio: configuracao.cardapio,

    promocoes: configuracao.promocoes,

    avaliacao: configuracao.avaliacao,

    site: configuracao.site

};

document.querySelectorAll('[data-config]').forEach(elemento => {

    const chave = elemento.dataset.config;

    const endereco = links[chave];

    if (endereco) {

        elemento.href = endereco;

        if (endereco.startsWith('https://')) {

            elemento.target = '_blank';

            elemento.rel = 'noopener noreferrer';

        }

    } else {

        elemento.addEventListener('click', evento => {

            evento.preventDefault();

            alert('Este serviço ainda não está disponível.');

        });

    }

});

document.querySelectorAll('[data-modal]').forEach(botao => {

    botao.addEventListener('click', () => {

        const idModal = botao.dataset.modal;

        const modal = document.getElementById(idModal);

        if (modal) {

            modal.showModal();

        }

    });

});

document.getElementById('ano').textContent =
    new Date().getFullYear();
const imagensPromocionais = [
    'assets/promocoes/promo1.png',
    'assets/promocoes/promo2.png',
    'assets/promocoes/promo3.png'
];

let indiceAtual = 0;

const imagemPromocao = document.getElementById('imagem-promocao');

const contador = document.getElementById('contador-promocao');

const btnAnterior = document.getElementById('anterior');

const btnProximo = document.getElementById('proximo');

const btnPedirPromocao = document.getElementById('pedir-promocao');

function atualizarPromocao() {

    imagemPromocao.src =
        imagensPromocionais[indiceAtual];

    contador.textContent =
        `${indiceAtual + 1} de ${imagensPromocionais.length}`;

    const mensagem = encodeURIComponent(
        `Olá! Gostaria de saber mais sobre a promoção ${indiceAtual + 1}.`
    );

    btnPedirPromocao.href =
        `https://wa.me/${configuracao.telefone}?text=${mensagem}`;

}
btnProximo.addEventListener('click', () => {

    indiceAtual++;

    if (indiceAtual >= imagensPromocionais.length) {

        indiceAtual = 0;

    }

    atualizarPromocao();

});


btnAnterior.addEventListener('click', () => {

    indiceAtual--;

    if (indiceAtual < 0) {

        indiceAtual = imagensPromocionais.length - 1;

    }

    atualizarPromocao();

});

// Inicializa o carrossel de promoções
atualizarPromocao();

// Sistema de avaliação
const estrelas = document.querySelectorAll('.estrelas button');

const textoAvaliacao = document.getElementById('texto-avaliacao');

let notaSelecionada = 0;


const classificacoes = [
    'Selecione uma nota',
    'Muito ruim',
    'Ruim',
    'Regular',
    'Muito bom',
    'Excelente!'
];

estrelas.forEach(estrela => {

    estrela.addEventListener('click', () => {

        notaSelecionada = Number(estrela.dataset.nota);

        estrelas.forEach(item => {

            const nota = Number(item.dataset.nota);

            if (nota <= notaSelecionada) {

                item.classList.add('ativa');

            } else {

                item.classList.remove('ativa');

            }

            item.setAttribute(
                'aria-pressed',
                nota === notaSelecionada
            );

        });

        textoAvaliacao.textContent =
            classificacoes[notaSelecionada];

    });

});


const formAvaliacao =
    document.getElementById('form-avaliacao');


formAvaliacao.addEventListener('submit', evento => {

    evento.preventDefault();

    if (notaSelecionada === 0) {

        alert('Por favor, selecione uma nota.');

        return;
    }

    const nome =
        document.getElementById('nome-cliente').value.trim();

    const comentario =
        document.getElementById('comentario').value.trim();

    if (nome === '') {

        alert('Por favor, informe seu nome.');

        return;
    }

    const mensagemAvaliacao = `
🍕 AVALIAÇÃO ZERO1 PIZZARIA

Cliente: ${nome}

Nota: ${notaSelecionada}/5

Classificação: ${classificacoes[notaSelecionada]}

Comentário: ${comentario || 'Sem comentário'}
    `;

    const mensagemCodificada =
        encodeURIComponent(mensagemAvaliacao);

    const url =
        `https://wa.me/${configuracao.telefone}?text=${mensagemCodificada}`;

    window.open(url, '_blank', 'noopener,noreferrer');

});
