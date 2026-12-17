import { Hero } from './components/Hero'
import { ProjectList } from './components/ProjectList'

export function App() {
  return (
    <>
      <header>
        <strong>Portfolio</strong>
        <nav aria-label="Page navigation"><a href="#projects">Projects</a></nav>
      </header>
      <main>
        <Hero />
        <ProjectList />
      </main>
      <footer>Viewing <output>{window.location.host || 'a local copy'}</output></footer>
    </>
  )
}
