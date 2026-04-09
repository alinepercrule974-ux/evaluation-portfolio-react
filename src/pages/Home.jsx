import heroBg from "../assets/hero-bg.jpg";
import coder from "../assets/john-doe-about.jpg";

function Home() {
  return (
    <>
      {/* HERO */}
      <div
        className="d-flex align-items-center justify-content-center text-center text-white"
        style={{
          height: "100vh",
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div>
          <h1 className="fw-bold">Bonjour, je suis John Doe</h1>
          <h2>Développeur web full stack</h2>
          <a href="#about" className="btn btn-danger mt-3">
            En savoir plus
          </a>
        </div>
      </div>

      {/* A PROPOS + COMPÉTENCES */}
      <section id="about" className="container py-5">
        <div className="row shadow p-4">

          {/* A PROPOS */}
          <div className="col-md-6">
            <h4 className="border-bottom pb-2">A propos</h4>

            <img src={coder} className="img-fluid mb-3" />

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
              necessitatibus consectetur tempora perferendis nostrum, ex delectus
              reiciendis impedit aut iure enim placeat? Natus,neque at?
            </p>

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus
              consectetur tempore perferendis nostrum.ex delectus reiciendis impedit 
              aut iure enim placeat? Natus,neque at?
            </p>

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus
              consectetur tempora perferendis nostrum.ex delectus reiciendis impedit
              aut iure enim placeat? Natus,neque at?
            </p>
          </div>

          {/* COMPÉTENCES */}
          <div className="col-md-6">
            <h4 className="border-bottom pb-2">Mes compétences</h4>

            <p>HTML 90%</p>
            <div className="progress mb-3">
              <div className="progress-bar bg-danger" style={{ width: "90%" }}></div>
            </div>

            <p>CSS3 80%</p>
            <div className="progress mb-3">
              <div className="progress-bar bg-info" style={{ width: "80%" }}></div>
            </div>

            <p>JAVASCRIPT 70%</p>
            <div className="progress mb-3">
              <div className="progress-bar bg-warning" style={{ width: "70%" }}></div>
            </div>

            <p>PHP 60%</p>
            <div className="progress mb-3">
              <div className="progress-bar bg-success" style={{ width: "60%" }}></div>
            </div>

            <p>REACT 50%</p>
            <div className="progress mb-3">
              <div className="progress-bar bg-primary" style={{ width: "50%" }}></div>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}

export default Home;