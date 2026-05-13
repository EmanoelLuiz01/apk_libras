function mostrarPalavras(aula) {
  document.getElementById('modalTitulo').textContent = aula.titulo;
  const lista = document.getElementById('listaPalavras');
  lista.innerHTML = aula.palavras.map(p => `<li>${p}</li>`).join('');
  document.getElementById('modal').classList.remove('hidden');
}

function fecharModal() {
  document.getElementById('modal').classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.aula').forEach(item => {
    item.addEventListener('click', () => {
      const aula = PALAVRAS[Number(item.dataset.aula)];
      if (!aula) return;
      mostrarPalavras(aula);
    });
  });

  document.getElementById('modalClose').addEventListener('click', fecharModal);
  document.getElementById('modal').addEventListener('click', (event) => {
    if (event.target.id === 'modal') {
      fecharModal();
    }
  });
});
