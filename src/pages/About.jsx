
import './About.css';

function About(){

    const user = "aalleexx2211";
    const domain = "gmail.com"

    return(
        <div className="about">
            <div className="aboutLeft">
                <h1>About Me</h1>
                <p>Nice to meet you! My name is Alex Han. After graduating from the University of Sydney with a Bachelor's in Design Computing, I have honed a diverse skillset and understanding of UI/UX design, frontend engineering, and project management across various experiences. Over the past few years, I have worked at and for some of the top companies in the world, including designing an experimental AI-powered HR Portal for Deloitte and serving as a primary project manager in a collaboration between STARLUX AIRLINES and Hajime Sorayama.</p>
                <br></br>
                <p>I am fluent in English and Mandarin Chinese, with an N2 (business) level of Japanese. In addition, I am a dual American and Taiwanese citizen, and currently hold a Japanese work visa (Engineer/Specialist in Humanities/International Services).</p>

                <div className="contactDetails">
                    <h2>Contact Details</h2>
                    <div className="contactLinks">
                        <a href={`mailto:${user}@${domain}`}><img className="contactIcon" src="/portfolio/images/icons/gmail.png"/></a>
                        <a href="https://www.linkedin.com/in/alexhanlink/"><img className="contactIcon" src="/portfolio/images/icons/linkedin.png"/></a>
                        <a href="https://github.com/mralexhan"><img className="contactIcon" src="/portfolio/images/icons/github.png"/></a>
                    </div>
                </div>
                
                
            </div>
            <div className="aboutRight">
                <img src="/portfolio/images/myface/myface.png"/>
            </div>
        </div>
    )
}

export default About;