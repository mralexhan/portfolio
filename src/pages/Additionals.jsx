import './Projects.css';
import ProjectCard from '../components/ProjectCard';
import {additionals} from "../data/additionals/additionals";

function Additionals() {

    return (
        <div id="projects">
            <h1>Additionals</h1>
            <div id="projectsGrid">
                {additionals.map((additional) => (
                    <ProjectCard 
                        type="additionals"
                        key={additional.id}
                        slug={additional.slug}
                        title={additional.title}
                        year={additional.year}
                        description={additional.short_description}
                        organization={additional.organization}
                        imgsrc={additional.gallery[0]}
                    />
                ))}
            </div>
        </div>
    )
}

export default Additionals;