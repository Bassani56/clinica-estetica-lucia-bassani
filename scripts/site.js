// Menu do celular
const botao = document.querySelector('.abrir')
const menu = document.querySelector('.menu')

function alternarMenu(abrir) {
    menu.classList.toggle('aberto', abrir)
    botao.setAttribute('aria-expanded', String(abrir))
    botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu')
}

botao.addEventListener('click', () => alternarMenu(!menu.classList.contains('aberto')))
menu.addEventListener('click', (event) => { if (event.target.closest('a')) alternarMenu(false) })
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') alternarMenu(false) })
