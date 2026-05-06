import { NAV_LINKS } from '../constants';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="container">
        <div className="logo">🚀 NexaStart</div>
        <nav>
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`}>{link.title}</a>
          ))}
          <a href="#contacto" className="btn-outline">Contacto</a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
