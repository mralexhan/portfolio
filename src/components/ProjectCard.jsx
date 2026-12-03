import "./ProjectCard.css";
import {Link} from "react-router-dom";

function ProjectCard({type, imgsrc, slug, title, year, organization, description}){
    const routeStr = slug;

    return (
        <Link to={`/${type}/${routeStr}`}  className="projectCard">
            <img src={imgsrc} alt={title}/>
            <div className="cardInfo">
                <div className="cardDetails">
                    <p><em>{organization}</em></p>
                    <p><em>{year}</em></p>
                </div>
                <h2>{title}</h2>
                <p className="cardDescription">{description}</p>
                <span className="cardLink">Learn More</span>
            </div>
        </Link>
    )
}

export default ProjectCard;