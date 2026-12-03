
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
                <p>I am a native English speaker, fluent in Mandarin Chinese, and hold an N2 (business) level of Japanese. In addition, I am a dual American and Taiwanese citizen, and currently hold a Japanese work visa (Engineer/Specialist in Humanities/International Services).</p>

                <h2>Technical Skills</h2>
                <div className="skillContainer">
                    <div className="skill">
                        <img src="/portfolio/images/skills/html.png"/>
                        <p>HTML</p>
                    </div>
                    <div className="skill">
                        <img src="/portfolio/images/skills/css.png"/>
                        <p>CSS</p>
                    </div>
                    <div className="skill">
                        <img src="/portfolio/images/skills/javascript.png"/>
                        <p>Javascript</p>
                    </div>
                    <div className="skill">
                        <img src="/portfolio/images/skills/react.png"/>
                        <p>React.js</p>
                    </div>
                    <div className="skill">
                        <img src="/portfolio/images/skills/nodejs.png"/>
                        <p>Node.js</p>
                    </div>
                    <div className="skill">
                        <img src="/portfolio/images/skills/php.png"/>
                        <p>PHP</p>
                    </div>
                    <div className="skill">
                        <img src="/portfolio/images/skills/sql.png"/>
                        <p>SQL</p>
                    </div>
                    <div className="skill">
                        <img src="/portfolio/images/skills/git.png"/>
                        <p>Git</p>
                    </div>
                    <div className="skill">
                        <img src="/portfolio/images/skills/python.png"/>
                        <p>Python</p>
                    </div>
                    <div className="skill">
                        <img src="/portfolio/images/skills/java.png"/>
                        <p>Java</p>
                    </div>
                </div>

                <h2>Design Tools</h2>
                <div className="skillContainer">
                    <div className="skill">
                        <img src="/portfolio/images/skills/figma.png"/>
                        <p>Figma</p>
                    </div>
                    <div className="skill">
                        <img src="/portfolio/images/skills/illustrator.png"/>
                        <p>Illustrator</p>
                    </div> 
                    <div className="skill">
                        <img src="/portfolio/images/skills/aftereffects.png"/>
                        <p>After Effects</p>
                    </div> 
                    <div className="skill">
                        <img src="/portfolio/images/skills/canva.png"/>
                        <p>Canva</p>
                    </div> 
                </div>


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
                <img src="/portfolio/images/myface.jpg"/>
            </div>
        </div>
    )
}

export default About;