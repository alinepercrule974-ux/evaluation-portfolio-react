function Contact() {
  return (
    <div className="container py-5">

      {/* TITRE */}
      <div className="text-center mb-5">
        <h2>Contact</h2>
        <p>
          Pour me contacter en vue d’un entretien ou d’une future collaboration,
          merci de remplir le formulaire de contact.
        </p>
        <hr className="w-25 mx-auto border-primary border-3" />
      </div>

      {/* CONTENU */}
      <div className="row shadow p-4">

        {/* FORMULAIRE */}
        <div className="col-md-6">
          <h5 className="border-bottom pb-2">Formulaire de contact</h5>

          <form>
            <input className="form-control mb-3" placeholder="Votre nom" />
            <input className="form-control mb-3" placeholder="Votre adresse email" />
            <input className="form-control mb-3" placeholder="Votre numéro de téléphone" />
            <input className="form-control mb-3" placeholder="Sujet" />
            <textarea className="form-control mb-3" rows="5" placeholder="Votre message"></textarea>

            <div className="text-center">
              <button className="btn btn-primary">Envoyer</button>
            </div>
          </form>
        </div>

        {/* COORDONNÉES */}
        <div className="col-md-6">
          <h5 className="border-bottom pb-2">Mes coordonnées</h5>

          <p><strong>John Doe</strong></p>
          <p>40 rue Laure Diebold</p>
          <p>69009 Lyon, France</p>
          <p>10 20 30 40 50</p>
          <p>john.doe@gmail.com</p>

          {/* CARTE GOOGLE */}
          <iframe
            src="https://www.google.com/maps?q=40+rue+Laure+Diebold+Lyon&output=embed"
            width="100%"
            height="250"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

      </div>
    </div>
  )
}

export default Contact