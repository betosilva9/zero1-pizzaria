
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
