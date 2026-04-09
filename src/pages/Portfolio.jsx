import banner from "../assets/banner.jpg";
import fresh from "../assets/fresh-food.jpg";
import restaurant from "../assets/restaurant-japonais.jpg";
import bienEtre from "../assets/espace-bien-etre.jpg";
import seo from "../assets/seo.jpg";
import coder from "../assets/coder.jpg";
import screens from "../assets/screens.jpg";

function Portfolio() {
  return (
    <>
      {/* BANNIÈRE */}
      <div
        style={{
          height: "200px",
          backgroundImage: `url(${banner})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      ></div>

      {/* TITRE */}
      <section className="container py-5 text-center">
        <h2>Portfolio</h2>
        <p>Voici quelques-unes de mes réalisations</p>
        <hr className="w-25 mx-auto border-primary border-3" />
      </section>

      {/* CARTES */}
      <section className="container pb-5">
        <div className="row g-4">

          {/* CARD 1 */}
          <div className="col-md-4">
            <div className="card shadow text-center">
              <img src={fresh} className="card-img-top" />
              <div className="card-body">
                <h5>Fresh Food</h5>
                <p>Site de vente de produits bio en ligne</p>
                <button className="btn btn-primary">Voir le site</button>
                <p className="mt-2 small">Site réalisé avec PHP et MySQL</p>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-md-4">
            <div className="card shadow text-center">
              <img src={restaurant} className="card-img-top" />
              <div className="card-body">
                <h5>Restaurant Akira</h5>
                <p>Site de vente de produits frais en ligne</p>
                <button className="btn btn-primary">Voir le site</button>
                <p className="mt-2 small">Site réalisé avec WordPress</p>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-md-4">
            <div className="card shadow text-center">
              <img src={bienEtre} className="card-img-top" />
              <div className="card-body">
                <h5>Espace bien-être</h5>
                <p>Site de vente de produits bien-être</p>
                <button className="btn btn-primary">Voir le site</button>
                <p className="mt-2 small">Site réalisé avec LARAVEL</p>
              </div>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="col-md-4">
            <div className="card shadow text-center">
              <img src={seo} className="card-img-top" />
              <div className="card-body">
                <h5>SEO</h5>
                <p>Amélioration du référencement d’un site e-commerce</p>
                <button className="btn btn-primary">Voir le site</button>
                <p className="mt-2 small">Utilisation des outils SEO</p>
              </div>
            </div>
          </div>

          {/* CARD 5 */}
          <div className="col-md-4">
            <div className="card shadow text-center">
              <img src={coder} className="card-img-top" />
              <div className="card-body">
                <h5>Création d’une API</h5>
                <p>Création d’une API RESTFUL publique</p>
                <button className="btn btn-primary">Voir le site</button>
                <p className="mt-2 small">PHP - SYMFONY</p>
              </div>
            </div>
          </div>

          {/* CARD 6 */}
          <div className="col-md-4">
            <div className="card shadow text-center">
              <img src={screens} className="card-img-top" />
              <div className="card-body">
                <h5>Maquette d’un site web</h5>
                <p>Création de prototype d’un site</p>
                <button className="btn btn-primary">Voir le site</button>
                <p className="mt-2 small">Réalisé avec FIGMA</p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Portfolio;