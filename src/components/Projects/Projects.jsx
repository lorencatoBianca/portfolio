import React from 'react';
import { ExternalLink, Github, GraduationCap } from 'lucide-react';
import { projectsData } from '../../datas/projectsData.js';

const Projects = () => {
  return (
    <section id="projects">
      <h2 className="section-title">Selected Projects</h2>

      <div className="projects-grid">
        {projectsData.map((project) => (
          <div key={project.id} className="project-card glass-panel">
            <div className="project-content">
              <div className="project-header">
                <div className="project-title-wrapper">
                  <h3>{project.title}</h3>
                  <div className="project-badges">
                    {project.year && <span className="badge year-badge">{project.year}</span>}
                    {project.isTCC && (
                      <span className="badge tcc-badge">
                        <GraduationCap size={14} />
                        Capstone
                      </span>
                    )}
                  </div>
                </div>
                <div className="project-links">
                  {project.github !== '#' && (
                    <a href={project.github} className="icon-link" target="_blank" rel="noopener noreferrer">
                      <Github size={20} />
                    </a>
                  )}
                  {project.link !== '#' && (
                    <a href={project.link} className="icon-link" target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
              <p className="project-desc">{project.description}</p>
              <ul className="project-tags">
                {project.tags.map((tag, i) => (
                  <li key={i}>{tag}</li>
                ))}
              </ul>
            </div>
            {/* Hover glow effect element */}
            <div className="hover-glow"></div>
          </div>
        ))}
      </div>

      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2rem;
        }

        .project-card {
          position: relative;
          display: flex;
          flex-direction: column;
          border-radius: 16px;
          transition: transform 0.3s ease, border-color 0.3s ease;
          overflow: hidden;
          background: rgba(18, 14, 24, 0.6);
        }
        
        .project-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, var(--primary-glow), var(--primary-accent));
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .project-card:hover {
          transform: translateY(-8px);
          border-color: rgba(196, 113, 237, 0.4);
        }
        
        .project-card:hover::before {
          opacity: 1;
        }

        .project-content {
          padding: 2.5rem 2rem;
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .project-title-wrapper {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .project-badges {
          display: flex;
          gap: 0.5rem;
        }

        .badge {
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.2rem 0.6rem;
          border-radius: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .year-badge {
          background: rgba(255, 255, 255, 0.1);
          color: var(--text-muted);
        }

        .tcc-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          background: rgba(142, 45, 226, 0.2);
          color: var(--primary-glow);
          border: 1px solid rgba(196, 113, 237, 0.3);
          text-transform: none;
          letter-spacing: normal;
        }

        .project-header h3 {
          font-size: 1.5rem;
          color: var(--text-main);
          margin: 0;
        }

        .project-links {
          display: flex;
          gap: 1rem;
        }

        .icon-link {
          color: var(--text-muted);
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .icon-link:hover {
          color: var(--purple-light);
          transform: translateY(-2px);
        }

        .project-desc {
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 2rem;
          flex-grow: 1;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .project-tags li {
          font-family: var(--font-display);
          font-size: 0.85rem;
          color: var(--purple-light);
          background: rgba(196, 113, 237, 0.1);
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          letter-spacing: 0.5px;
        }

        .hover-glow {
          position: absolute;
          width: 200px;
          height: 200px;
          background: radial-gradient(circle, rgba(142, 45, 226, 0.15) 0%, transparent 70%);
          border-radius: 50%;
          top: -100px;
          right: -100px;
          pointer-events: none;
          transition: opacity 0.3s ease;
          opacity: 0;
        }

        .project-card:hover .hover-glow {
          opacity: 1;
        }
      `}</style>
    </section>
  );
};

export default Projects;
