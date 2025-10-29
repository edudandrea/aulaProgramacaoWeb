export function homeTemplate() {
  return `
    <section class="hero" aria-labelledby="hero-title">
      <div class="container">
        <h1 id="hero-title">ONG Exemplo — Transformando realidades</h1>
        <p>Missão: promover inclusão social por meio de educação e cultura.</p>
        <a class="btn" href="#projetos">Conheça nossos projetos</a>
      </div>
    </section>

    <section class="about container" aria-labelledby="about-title">
      <h2 id="about-title">Quem somos</h2>
      <p>Somos uma organização sem fins lucrativos comprometida com a transformação social através da educação e da cultura. Atuamos em comunidades de baixa renda com projetos de capacitação, arte e cidadania.</p>
    </section>

    <section class="highlights container" aria-labelledby="impact-title">
      <h2 id="impact-title">Nossos Impactos</h2>
      <ul class="cards">
        <li><article><h3>Projetos atendidos</h3><p>120+ projetos realizados.</p></article></li>
        <li><article><h3>Voluntários</h3><p>Mais de 2.000 voluntários engajados.</p></article></li>
      </ul>
    </section>

    <section id="contato" class="contact container" aria-labelledby="contact-title">
      <h2 id="contact-title">Contato</h2>
      <p>Email: <a href="mailto:contato@ongexemplo.org">contato@ongexemplo.org</a> | Telefone: (11) 99999-9999</p>
    </section>
  `;
}
