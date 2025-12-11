document.addEventListener('DOMContentLoaded', function() {
    const tela1 = document.getElementById('tela1');
    const tela2 = document.getElementById('tela2');
    const tela3 = document.getElementById('tela3');
    
    const sim = document.getElementById('sim');
    const nao = document.getElementById('nao');
    const ss = document.getElementById('ss');
    const n = document.getElementById('n');
    
    // De tela1 para tela2
    sim.addEventListener('click', function() {
        tela1.classList.add('hidden');
        tela2.classList.remove('hidden');
    });
    
    // Voltar ao início
    nao.addEventListener('click', function() {
        location.reload(); // Recarrega a página
    });
    
    // De tela2 para tela3
    ss.addEventListener('click', function() {
        tela2.classList.add('hidden');
        tela3.classList.remove('hidden');
    });
    
    // De tela2 para tela1
    n.addEventListener('click', function() {
        tela2.classList.add('hidden');
        tela1.classList.remove('hidden');
    });
});