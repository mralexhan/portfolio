import {useState} from "react";
import {useParams} from "react-router-dom";
import {projects} from "../data/projects";
import {Link} from "react-router-dom";
import './ProjectDetails.css';

function ProjectDetails(){

    const {slug} = useParams();
    const projectData = projects.find((item) => item.slug === slug);

    const [activeImage, setActiveImage] = useState(0);

    if (!projectData){
        return <p>Project not found. {slug}</p>
    }

    const paragraphs = projectData.long_description.trim().split(/\n+/);

    return(
        <div className="projectDetails">
            <Link to="/projects"  className="backButton"><img src="/portfolio/images/icons/back.png"/>Back</Link>
            <div className="projectDescriptionArea">
                <div className="projectLeft">
                    <h1>{projectData.title}</h1>
                    <p className="projectOrganization"><em>{projectData.organization}&nbsp;&nbsp;|&nbsp;&nbsp;{projectData.year}</em></p>
                    {paragraphs.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>
                <div className="projectRight">
                    <img src={projectData.gallery[activeImage]} alt={`Project Image ${activeImage + 1}`}/>
                    <div className="projectThumbnails">
                        {projectData.gallery.map((image, index) => (
                            <button key={index} 
                                    className={`projectThumbnail ${activeImage === index ? "active" : ""}`} 
                                    onClick={() => setActiveImage(index)}>
                                <img src={image} alt={`Thumbnail ${index + 1}`}/>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="skillArea">
                <h2>Skills Used</h2>
                <div className="projectSkills">
                    {projectData.skills.map((skill, index) => (
                        <p className="skillTag" key={index}>{skill}</p>
                    ))}
                </div>
            </div>

            <div className="projectLinkArea">
                <h2>External Links</h2>

                <div className="linkContainer">

                    {projectData.links.length == 0 ? 
                    
                    <p className="emptyLinks">{projectData.link_message}</p> 
                    
                    : 

                    projectData.links.map((link, index) => (
                        <a className ="projectExtLink" href={link.url}>
                            <img className={link.type == "external" ? "extLinkSmall" : "extLinkBig"} src={link.icon}/>
                            <span>{link.label} <img className="extLinkIcon" src="/portfolio/images/icons/external-link.png"></img></span>
                        </a>
                    ))}


                    
                </div>

            </div>
        </div>
    )
}

export default ProjectDetails;