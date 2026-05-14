function sortearPalavraAleatoria() {
    let todasPalavras = [];
    PALAVRAS.forEach(categoria => {
        todasPalavras = todasPalavras.concat(categoria.palavras);
    });
    const indiceAleatorio = Math.floor(Math.random() * todasPalavras.length);
    return {
        palavra: todasPalavras[indiceAleatorio]
    };
}

function atualizarTela(resultado) {
    document.getElementById('categoriaSorteada').textContent = 'Palavra sorteada';
    document.getElementById('palavraSorteada').textContent = resultado.palavra;
    const resultadoDiv = document.querySelector('.resultado');
    resultadoDiv.style.transform = 'scale(1.02)';
    setTimeout(() => {
        resultadoDiv.style.transform = 'scale(1)';
    }, 200);
}

function configurarEventos() {
    const btnTodas = document.getElementById('btnTodas');
    if (!btnTodas) return;

    btnTodas.addEventListener('click', (e) => {
        e.preventDefault();
        const resultado = sortearPalavraAleatoria();
        atualizarTela(resultado);
    });
}

function init() {
    configurarEventos();
    const resultadoInicial = sortearPalavraAleatoria();
    atualizarTela(resultadoInicial);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
