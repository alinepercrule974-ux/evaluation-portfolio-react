function Legal() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">
        Mentions légales
        <hr className="w-25 mx-auto border-primary border-3" />
      </h1>

      <div className="accordion" id="accordionLegal">

        {/* ÉDITEUR */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button" data-bs-toggle="collapse" data-bs-target="#editor">
              Éditeur du site
            </button>
          </h2>
          <div id="editor" className="accordion-collapse collapse show">
            <div className="accordion-body">
              John Doe <br />
              40 rue Laure Diebold <br />
              69009 Lyon, France <br />
              john.doe@gmail.com
            </div>
          </div>
        </div>

        {/* HÉBERGEUR */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#host">
              Hébergeur
            </button>
          </h2>
          <div id="host" className="accordion-collapse collapse">
            <div className="accordion-body">
              OVH <br />
              2 rue Kellermann <br />
              59100 Roubaix, France
            </div>
          </div>
        </div>

        {/* CRÉDITS */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#credits">
              Crédits
            </button>
          </h2>
          <div id="credits" className="accordion-collapse collapse">
            <div className="accordion-body">
              <h5>Crédits</h5>
              <p>
                Ce site a été réalisé par John Doe, étudiant au{" "}
                <a href="#">Centre Européen de formation</a>.
              </p>
              <p>
                Les images utilisées sur ce site sont libres de droits et ont été obtenues sur le site{" "}
                <a href="#">Pixabay</a>.
              </p>
              <p>
                La favicon de ce site a été fournie par{" "}
                <a href="#">John doe Icons erstellt von Freepik - Flaticon</a>.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Legal