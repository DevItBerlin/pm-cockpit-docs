// Setzt die E-Mail-Adresse erst im Browser zusammen, damit sie nicht im Klartext im Quelltext steht.
document.querySelectorAll('.em[data-x]').forEach(function (el) {
  var a = atob(el.getAttribute('data-x')).split('').reverse().join('');
  var link = document.createElement('a');
  link.href = 'mailto:' + a;
  link.textContent = a;
  el.replaceWith(link);
});
