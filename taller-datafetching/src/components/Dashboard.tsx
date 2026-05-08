import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import projectsData from '../data.json'
import type { Project } from '../types/Project'

type StatusFilter = Project['status'] | 'Todos'

const statusOptions: StatusFilter[] = [
  'Todos',
  'Activo',
  'Mantenimiento',
  'Pendiente',
]

function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([])
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('Todos')

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setProjects(projectsData as Project[])
    }, 0)

    return () => window.clearTimeout(timer)
  }, [])

  const filteredProjects =
    statusFilter === 'Todos'
      ? projects
      : projects.filter((project) => project.status === statusFilter)

  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">Cero Emisiones</p>
        <h1>GreenPoint - Dashboard de Energia Solar</h1>
        <p>
          Supervision de proyectos de instalacion, capacidad de generacion y
          estado tecnico.
        </p>
      </header>

      <section className="toolbar" aria-label="Filtros del dashboard">
        <label htmlFor="status-filter">Filtrar por estado</label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value as StatusFilter)
          }
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </section>

      <section className="project-grid" aria-label="Proyectos solares">
        {filteredProjects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="card-heading">
              <h2>{project.name}</h2>
              <span className={`status ${project.status.toLowerCase()}`}>
                {project.status}
              </span>
            </div>
            <dl>
              <div>
                <dt>Ubicacion</dt>
                <dd>{project.location}</dd>
              </div>
              <div>
                <dt>Capacidad</dt>
                <dd>{project.capacity} kWh</dd>
              </div>
            </dl>
            <Link to={`/proyecto/${project.id}`}>Ver detalle</Link>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Dashboard
