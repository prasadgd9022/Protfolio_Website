interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  date: string
  highlights: string[]
  link?: string
}

export default function Projects() {
  const projects: Project[] = [
    {
      id: 1,
      title: 'Weed Detection using YOLOv9',
      description: 'Advanced object detection project using deep learning to identify and classify weeds for agricultural applications with enhanced accuracy.',
      technologies: ['YOLOv9', 'Machine Learning', 'Python', 'Kaggle', 'Google Colab'],
      date: 'March 2024',
      highlights: [
        'Implemented YOLOv9 architecture for real-time weed detection',
        'Optimized crop management through precise identification',
        'Achieved high accuracy in agricultural plant classification'
      ]
    },
    {
      id: 2,
      title: 'Sentiment Analysis on YouTube Comments',
      description: 'NLP model for analyzing customer sentiment from web-scraped YouTube data with support for multilingual analysis across 15+ languages.',
      technologies: ['NLP', 'Machine Learning', 'Python', 'VS Code', 'Google Colab'],
      date: 'November 2023',
      highlights: [
        'Deployed NLP model with 15% improved sentiment predictions',
        'Analyzed comments based on polarity and subjectivity scores',
        'Processed multilingual dataset covering 15+ languages for inclusive sentiment analysis'
      ]
    },
    {
      id: 3,
      title: 'News App',
      description: 'Dynamic news website featuring real-time article updates, search, filtering, and categorization capabilities using modern web technologies.',
      technologies: ['JavaScript', 'Node.js', 'APIs', 'HTML', 'CSS'],
      date: 'August 2023',
      highlights: [
        'Integrated multiple news APIs for real-time data',
        'Implemented search and filtering for enhanced UX',
        'Categorized content for better content discovery'
      ],
      link: 'https://github.com/prasadgd9022/NewsAPP'
    }
  ]

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2>My Projects</h2>
        <p className="projects-intro">
          Here are some of my recent projects showcasing my expertise in full-stack development, 
          machine learning, and solving real-world problems.
        </p>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="project-date">{project.date}</span>
              </div>
              <p className="project-description">{project.description}</p>
              
              <div className="project-highlights">
                <h4>Highlights:</h4>
                <ul>
                  {project.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <div className="technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
              
              {project.link && (
                <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                  View on GitHub →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
