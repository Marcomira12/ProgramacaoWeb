function mudesabido() {
    const btnEsq = document.getElementById('esquerda');
    const btnDir = document.getElementById('direita');
    btnEsq.innerText = 'BESTA';
    btnDir.innerText = 'SABIDO';
    btnEsq.classList.remove('verde');
    btnEsq.classList.add('vermelho');
    btnDir.classList.remove('vermelho');
    btnDir.classList.add('verde');
}
function retorneSabido() {
    const btnEsq = document.getElementById('esquerda');
    const btnDir = document.getElementById('direita');
    btnDir.innerText = 'BESTA';
    btnEsq.innerText = 'SABIDO';

    btnDir.classList.remove('verde');
    btnDir.classList.add('vermelho');
    
    btnEsq.classList.remove('vermelho');
    btnEsq.classList.add('verde');
}