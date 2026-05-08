import { Link, useParams } from 'react-router-dom'
import projectsData from '../data.json'
import type { Project } from '../types/Project'

function ProjectDetail() {
  const { id } = useParams()
  const project = (projectsData as Project[]).find(
    (item) => item.id === Number(id),
  )

  if (!project) {
    return (
      <main className="page detail-page">
        <Link className="back-link" to="/">
          Volver al dashboard
        </Link>
        <section className="detail-panel">
          <h1>Proyecto no encontrado</h1>
          <p>No existe un proyecto con el identificador solicitado.</p>
        </section>
      </main>
    )
  }

  return (
    <main className="page detail-page">
      <Link className="back-link" to="/">
        Volver al dashboard
      </Link>

      <section className="detail-panel">
        <div className="detail-title">
          <div>
            <p className="eyebrow">Detalle del proyecto</p>
            <h1>{project.name}</h1>
          </div>
          <span className={`status ${project.status.toLowerCase()}`}>
            {project.status}
          </span>
        </div>

        <dl className="technical-info">
          <div>
            <dt>ID</dt>
            <dd>{project.id}</dd>
          </div>
          <div>
            <dt>Ubicacion</dt>
            <dd>{project.location}</dd>
          </div>
          <div>
            <dt>Capacidad de generacion</dt>
            <dd>{project.capacity} kWh</dd>
          </div>
          <div>
            <dt>Estado</dt>
            <dd>{project.status}</dd>
          </div>
          <div className="wide">
            <dt>Descripcion tecnica</dt>
            <dd>{project.description}</dd>
          </div>
        </dl>
      </section>
    </main>
  )
}

export default ProjectDetail
