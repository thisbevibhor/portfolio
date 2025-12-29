import './Projects.css';

// Icons
const ExternalLinkIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
);

const GitHubIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
);

// Project data - You can update these later with actual details
const projects = [
    {
        id: 1,
        title: 'QTrip',
        description: 'A travel website with dynamic content, featuring city exploration, adventure selection, and reservation functionality. Built with responsive design principles.',
        techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
        liveUrl: '#', // Add your deployed URL here
        githubUrl: 'https://github.com/thisbevibhor/qtrip',
        image: null, // Add project screenshot later
        featured: true,
    },
    {
        id: 2,
        title: 'Genius',
        description: 'An interactive web application showcasing modern frontend techniques and user experience patterns. Features engaging UI components and smooth interactions.',
        techStack: ['React', 'CSS', 'JavaScript'],
        liveUrl: '#', // Add your deployed URL here
        githubUrl: 'https://github.com/thisbevibhor/genius',
        image: null,
        featured: true,
    },
    {
        id: 3,
        title: 'QKart',
        description: 'A full-featured e-commerce platform with product catalog, shopping cart, and checkout functionality. Implements state management and API integration.',
        techStack: ['React', 'Material-UI', 'REST API'],
        liveUrl: '#', // Add your deployed URL here
        githubUrl: 'https://github.com/thisbevibhor/qkart',
        image: null,
        featured: true,
    },
];

export default function Projects() {
    return (
        <section id="projects" className="projects section">
            <div className="container">
                <h2 className="section-title">
                    Featured <span className="text-gradient">Projects</span>
                </h2>

                <p className="projects__subtitle">
                    A collection of projects showcasing my skills in frontend development.
                    More projects coming soon as I continue building!
                </p>

                <div className="projects__grid">
                    {projects.map((project, index) => (
                        <article
                            key={project.id}
                            className="project-card animate-fade-in-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {/* Project Image Placeholder */}
                            <div className="project-card__image">
                                <div className="project-card__image-placeholder">
                                    <span className="project-card__image-icon">🚀</span>
                                    <span className="project-card__image-text">
                                        {project.title}
                                    </span>
                                </div>
                                {project.featured && (
                                    <span className="project-card__badge">Featured</span>
                                )}
                            </div>

                            {/* Project Content */}
                            <div className="project-card__content">
                                <h3 className="project-card__title">{project.title}</h3>
                                <p className="project-card__description">{project.description}</p>

                                {/* Tech Stack */}
                                <div className="project-card__tech">
                                    {project.techStack.map((tech) => (
                                        <span key={tech} className="tag">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="project-card__links">
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-card__link"
                                        aria-label={`View ${project.title} on GitHub`}
                                    >
                                        <GitHubIcon />
                                        <span>Code</span>
                                    </a>
                                    {project.liveUrl !== '#' && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-card__link project-card__link--primary"
                                            aria-label={`View ${project.title} live demo`}
                                        >
                                            <ExternalLinkIcon />
                                            <span>Live Demo</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* View All Projects CTA */}
                <div className="projects__cta">
                    <a
                        href="https://github.com/thisbevibhor?tab=repositories"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                    >
                        <GitHubIcon />
                        View All Repositories
                    </a>
                </div>
            </div>
        </section>
    );
}
