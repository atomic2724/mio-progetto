// Questo file contiene il comportamento della pagina.
// Il messaggio si vede nella console del browser (F12 → Console).
console.log('La pagina è pronta.');

// Mostra il saluto quando si clicca il pulsante.
document.getElementById('ciao-button').addEventListener('click', function () {
  document.getElementById('ciao-messaggio').textContent = 'ciao!!';
});

