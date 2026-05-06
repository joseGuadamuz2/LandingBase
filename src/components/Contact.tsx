import { useState } from 'react';

const Contact = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    setTimeout(() => {
      setFormStatus('success');
      
      const form = e.target as HTMLFormElement;
      form.reset();
      
      setTimeout(() => {
        setFormStatus('idle');
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contacto" className="contact">
      <div className="container contact-container">
        <div className="contact-info">
          <h2>¿Listo para impulsar tu idea?</h2>
          <p>Déjanos tus datos y nos pondremos en contacto contigo para empezar a diseñar tu landing page hoy mismo.</p>
        </div>
        <div className="contact-form-container">
          <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nombre Completo</label>
              <input type="text" id="name" name="name" required placeholder="Tu nombre" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Correo Electrónico</label>
              <input type="email" id="email" name="email" required placeholder="tu@correo.com" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Cuéntanos sobre tu negocio</label>
              <textarea id="message" name="message" rows={4} required placeholder="¿De qué trata tu idea o negocio?"></textarea>
            </div>
            <button type="submit" className="btn-primary w-100" disabled={formStatus === 'submitting'}>
              {formStatus === 'submitting' ? 'Enviando...' : 'Enviar Mensaje'}
            </button>
            <div id="form-message" className={`form-message ${formStatus === 'success' ? 'success-msg' : ''}`}>
              {formStatus === 'success' && '¡Gracias! Nos pondremos en contacto contigo pronto.'}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
