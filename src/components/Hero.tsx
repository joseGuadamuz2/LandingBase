const Hero = () => {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h1>Valida tu idea de negocio en <span>tiempo récord</span></h1>
          <p>Una landing page sencilla, moderna y optimizada para convertir visitantes en clientes. Ideal para emprendedores y pequeños negocios.</p>
          <div className="hero-actions">
            <a href="#contacto" className="btn-primary">Empieza Ahora</a>
            <a href="#beneficios" className="btn-secondary">Saber Más</a>
          </div>
        </div>
        <div className="hero-image-container">
          <img src="/business_hero.png" alt="Emprendedor trabajando en su idea" className="hero-img" id="hero-img-element" />
          <div className="glass-card float-card-1">
            <span className="icon">📱</span> Responsive
          </div>
          <div className="glass-card float-card-2">
            <span className="icon">⚡</span> Rápido
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
