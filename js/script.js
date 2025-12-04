// js/script.js

// Aguarda o evento DOMContentLoaded para garantir que todos os elementos
// do DOM estejam carregados antes de manipular o documento.
document.addEventListener('DOMContentLoaded', function () {

  // --- Atualização automática dos anos no footer ---
  // Seleciona os elementos onde o ano será atualizado
  const yearEls = [
    document.getElementById('year'),
    document.getElementById('year2'),
    document.getElementById('year3'),
    document.getElementById('year4')
  ];

  // Obtém o ano atual
  const nowYear = new Date().getFullYear();

  // Para cada elemento existente, insere o ano atual
  yearEls.forEach(el => {
    if (el) el.textContent = String(nowYear);
  });

  // --- Formulário de contacto (simulação de envio) ---
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    // Adiciona evento ao submeter o formulário
    contactForm.addEventListener('submit', function (e) {
      // Impede o envio real do formulário
      e.preventDefault();
      e.stopPropagation();

      // Verifica se o formulário está válido segundo as regras HTML5/Bootstrap
      if (!contactForm.checkValidity()) {
        // Se inválido, ativa as validações visuais do Bootstrap
        contactForm.classList.add('was-validated');
        return;
      }

      // Caso o formulário seja válido:
      // Simula o envio real e mostra um alerta acessível ao utilizador
      alert('Formulário enviado (simulação). Obrigado pelo contacto!');

      // Limpa o formulário
      contactForm.reset();

      // Remove a classe de validação para poder ser usada novamente
      contactForm.classList.remove('was-validated');
    }, false);
  }

  // --- Acessibilidade: suporte para uso do teclado na navegação ---
  // Seleciona todos os links do navbar
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    // Ao pressionar teclas dentro do link
    link.addEventListener('keydown', function (ev) {
      // Verifica se a tecla pressionada é Espaço ou Enter
      if (ev.key === ' ' || ev.key === 'Enter') {
        ev.preventDefault(); // Impede comportamento padrão
        link.click();        // Simula clique para ativar o link
      }
    });
  });

});
