import { projects } from '../projects'

export function ProjectList() {
  return (
    <section id="projects" aria-labelledby="project-heading">
      <h2 id="project-heading">Selected projects</h2>
      {projects.map(({ title, description }) => (
        <article key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </section>
  )
}
