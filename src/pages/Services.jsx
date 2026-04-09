function Services() {
  return (
    <section className="container py-5">
      <h2 className="text-center mb-5">Mes Services</h2>

      <div className="row">
        <div className="col-md-4 text-center">
          <i className="bi bi-code-slash fs-1 text-primary"></i>
          <h4 className="mt-3">Développement Web</h4>
          <p>Création de sites modernes avec React et JavaScript.</p>
        </div>

        <div className="col-md-4 text-center">
          <i className="bi bi-phone fs-1 text-primary"></i>
          <h4 className="mt-3">Responsive Design</h4>
          <p>Adapté mobile, tablette et desktop.</p>
        </div>

        <div className="col-md-4 text-center">
          <i className="bi bi-speedometer2 fs-1 text-primary"></i>
          <h4 className="mt-3">Performance</h4>
          <p>Optimisation pour une meilleure expérience utilisateur.</p>
        </div>
      </div>
    </section>
  )
}

export default Services