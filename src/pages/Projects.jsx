import './Projects.css';
import ProjectCard from '../components/ProjectCard';
import {projects} from "../data/projects";

function Projects() {

    return (
        <div id="projects">
            <h1>Projects</h1>
            <div id="projectsGrid">
                {projects.map((project) => (
                    <ProjectCard 
                        type="projects"
                        key={project.id}
                        slug={project.slug}
                        title={project.title}
                        year={project.year}
                        description={project.short_description}
                        organization={project.organization}
                        imgsrc={project.gallery[0]}
                    />
                ))}
            </div>
        </div>
    )
}

export default Projects;