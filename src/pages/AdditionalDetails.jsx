import {useState} from "react";
import {useParams} from "react-router-dom";
import {additionals} from "../data/additionals/additionals";
import {Link} from "react-router-dom";
import './ProjectDetails.css';

function AdditionalDetails(){

    const {slug} = useParams();
    const additionalData = additionals.find((item) => item.slug === slug);

    const [activeImage, setActiveImage] = useState(0);

    if (!additionalData){
        return <p>Project not found. {slug}</p>
    }

    const paragraphs = additionalData.long_description.trim().split(/\n+/);

    return(
        <div className="projectDetails">
            <Link to="/additionals"  className="backButton"><img src="/portfolio/images/icons/back.png"/>Back</Link>
            <div className="projectDescriptionArea">
                <div className="projectLeft">
                    <h1>{additionalData.title}</h1>
                    <p className="projectOrganization"><em>{additionalData.organization}&nbsp;&nbsp;|&nbsp;&nbsp;{additionalData.year}</em></p>
                    {paragraphs.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>
                {
                    additionalData.gallery.length > 1 ? 
                    <div className="projectRight">
                        <img src={additionalData.gallery[activeImage]} alt={`Project Image ${activeImage + 1}`} />
                        <div className="projectThumbnails">
                            {additionalData.gallery.map((image, index) => (
                                <button key={index}
                                    className={`projectThumbnail ${activeImage === index ? "active" : ""}`}
                                    onClick={() => setActiveImage(index)}>
                                    <img src={image} alt={`Thumbnail ${index + 1}`} />
                                </button>
                            ))}
                        </div>
                    </div>
                    :
                    <div className="additionalImage">
                        <img src={additionalData.gallery[0]} alt={`Project Image`}/>
                    </div>
                }
                </div>
            </div>
    )
}

export default AdditionalDetails;