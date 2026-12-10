let Slogan = document.getElementById('SectionSlogan')
let PratoPrinc = document.getElementById('PratoPrincipal')
let Navegacao = document.getElementById('Navegacao')
let ConteudoPrincipal = document.getElementById('ConteudoPrincipal')
let Carregamento = document.getElementById('Carregamento')
function Bcardapio(){
    ConteudoPrincipal.style.display='none';
    Carregamento.style.display='block'
    Carregamento.classList.add('pular')
    Carregamento.classList.add('surgir')
    setTimeout (() => {
        Carregamento.classList.remove('surgir')
    }, 500)
}