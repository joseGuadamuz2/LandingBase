import { FEATURES } from '../constants';

const Features = () => {
  return (
    <section id="beneficios" className="features">
      <div className="container">
        <h2 className="section-title">Ideal para el éxito de tu proyecto</h2>
        <div className="features-grid">
          {FEATURES.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
