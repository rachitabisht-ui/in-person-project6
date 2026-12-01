// Projects
// State it needs: which filter is active? (a string such as 'all')
//
// The projects array itself is NOT owned here. App owns it and passes it down
// as a prop (lifted state, Part 5). This component only owns the filter.

import { useState } from 'react'

// The filter buttons: `value` must match the `category` strings in the projects data.
const filters = [
  { value: 'all', label: 'All Projects' },
  { value: 'frontend', label: 'Frontend' },
  { value: 'fullstack', label: 'Full-Stack' },
  { value: 'design', label: 'Design' },
  { value: 'webapp', label: 'Web App' },
]

function Projects({ projects }) {
  // The ONE piece of state: which filter button is selected.
  const [activeFilter, setActiveFilter] = useState('all')

  // DERIVED, not stored: computed fresh on every render from `projects` + `activeFilter`.
  // If we kept this in its own useState, it could fall out of sync with the filter.
  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter(project => project.category === activeFilter)

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Featured Projects</h2>

        <div className="filter-buttons">
          {filters.map(filter => (
            <button
              key={filter.value}
              // "active" is added when this button's value equals the state
              className={`filter-btn ${activeFilter === filter.value ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Tier 1 extension: a derived count. Both numbers are just array lengths,
            so no new useState is needed and the count can never be wrong. */}
        <p className="projects-count">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className={`project-card ${project.featured ? 'featured' : ''}`}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href="#" className="project-link">
                      <span>🔗</span> Live Demo
                    </a>
                    <a href="#" className="project-link">
                      <span>💻</span> Code
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-category">{project.categoryLabel}</span>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span className="project-tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
