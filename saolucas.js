// Formulário de orçamento: em vez de enviar para o WordPress, abre o WhatsApp com os dados preenchidos.
(function () {
  document.addEventListener('submit', function (ev) {
    var form = ev.target;
    var num = form && form.getAttribute('data-sl-whatsapp');
    if (!num) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    var campos = [];
    form.querySelectorAll('input, select, textarea').forEach(function (el) {
      if (el.type === 'hidden' || el.type === 'submit' || !el.value) return;
      if (el.tagName === 'SELECT' && el.selectedIndex === 0) return;
      var label = form.querySelector('label[for="' + el.id + '"]');
      var nome = (label ? label.textContent : el.placeholder || el.name).trim();
      campos.push('*' + nome.replace(/[?:]\s*$/, '') + ':* ' + el.value.trim());
    });
    var msg = 'Olá! Vim pelo site e gostaria de um orçamento.\n\n' + campos.join('\n');
    window.open('https://wa.me/' + num + '?text=' + encodeURIComponent(msg), '_blank');
  }, true);
})();

// Cabeçalho: sombra ao rolar, menu do celular e destaque da seção atual.
(function () {
  var header = document.getElementById('sl-header');
  if (!header) return;
  var nav = document.getElementById('sl-nav');
  var burger = document.getElementById('sl-burger');

  function aoRolar() { header.classList.toggle('sl-rolou', window.scrollY > 10); }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  function fechar() { nav.classList.remove('sl-aberto'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Abrir menu'); }
  burger.addEventListener('click', function () {
    var abrir = !nav.classList.contains('sl-aberto');
    nav.classList.toggle('sl-aberto', abrir);
    burger.setAttribute('aria-expanded', String(abrir));
    burger.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', fechar); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechar(); });
  document.addEventListener('click', function (e) { if (!header.contains(e.target)) fechar(); });

  if (!('IntersectionObserver' in window)) return;
  var links = {};
  nav.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (en) {
      var a = links[en.target.id];
      if (a && en.isIntersecting) {
        nav.querySelectorAll('.sl-ativo').forEach(function (x) { x.classList.remove('sl-ativo'); });
        a.classList.add('sl-ativo');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) obs.observe(s); });
})();
