  const links = document.querySelectorAll('.nav-link');

  links.forEach(link => {
    link.addEventListener('click', function () {
      links.forEach(l => l.classList.remove('active')); // شيل active من الكل
      this.classList.add('active'); // ضيفها للينك اللي اتداس عليه
    });
  });