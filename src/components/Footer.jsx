import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-white p-5 mt-5">
      <div className="container">
        <div className="row">

          {/* COLONNE 1 */}
          <div className="col-md-4">
            <h5>John Doe</h5>
            <p>40 rue Laure Diebold</p>
            <p>69009 Lyon, France</p>
            <p>10 20 30 40 50</p>
            <p>john.doe@gmail.com</p>

            <div>
              <i className="bi bi-github me-2"></i>
              <i className="bi bi-twitter me-2"></i>
              <i className="bi bi-linkedin"></i>
            </div>
          </div>

          {/* COLONNE 2 */}
          <div className="col-md-4">
            <h5>Liens utiles</h5>
            <ul className="list-unstyled">
              <li><Link className="text-white" to="/">Accueil</Link></li>
              <li><Link className="text-white" to="/services">Services</Link></li>
              <li><Link className="text-white" to="/portfolio">Portfolio</Link></li>
              <li><Link className="text-white" to="/contact">Me contacter</Link></li>
              <li><Link className="text-white" to="/legal">Mentions légales</Link></li>
            </ul>
          </div>

          {/* COLONNE 3 */}
          <div className="col-md-4">
            <h5>Mes dernières réalisations</h5>
            <ul className="list-unstyled">
              <li>Fresh Food</li>
              <li>Restaurant Akira</li>
              <li>Espace bien-être</li>
              <li>SEO</li>
              <li>Création d'une API</li>
              <li>Maquette d’un site</li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;