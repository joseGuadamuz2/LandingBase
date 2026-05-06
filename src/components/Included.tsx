import { INCLUDED_ITEMS } from '../constants';

const Included = () => {
  return (
    <section className="included">
      <div className="container">
        <div className="included-content glass-panel">
          <h2>¿Qué incluye esta Landing Page?</h2>
          <ul className="included-list">
            {INCLUDED_ITEMS.map((item, index) => (
              <li key={index}>
                <span className="check">✓</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Included;
