import './Home.css';
import {Link} from "react-router-dom";

import profilePic from "../assets/home/profile-picture.png";
import usydLogo from "../assets/home/university-of-sydney.png";
import deloitteLogo from "../assets/home/deloitte.png";
import kikiLogo from "../assets/home/kiki-inc.png";
import zoLogo from "../assets/home/zero-one.png";
import jetLogo from "../assets/home/jetabroad.png";

import starluxLogo from "../assets/home/starlux-airlines.png";
import sorayamaLogo from "../assets/home/sorayama.png";
import xoLogo from "../assets/home/xo.png";
import rhinoLogo from "../assets/home/rhinoshield.png";

function Home() {
    return (
        <div id="home">
            <div id="homeLeft">
                <img src={profilePic} alt="Alex Han profile image" />
                <h2>Alex Han</h2>
            </div>

            <div id="homeRight">
                <h2>UI/UX Designer. Frontend Developer. Project Manager.</h2>
                <div className="homeShowcase">
                    <h3>Experience</h3>
                    <div className="logoLine">
                        <img className="homeLogo" src={usydLogo} alt="university of sydney logo"/>
                        <img className="homeLogo" src={deloitteLogo} alt="deloitte logo"/>
                        <img className="homeLogo" src={kikiLogo} alt="kiki inc logo"/>
                        <img className="homeLogo" src={zoLogo} alt="zerone tech logo"/>
                        <img className="homeLogo" src={jetLogo} alt="jetabroad logo"/>
                    </div>
                </div> 
                <div className="homeShowcase">
                    <h3>Projects</h3>
                    <div className="logoLine">
                        <img className="homeLogo" src={sorayamaLogo} alt="sorayama logo"/>
                        <img className="homeLogo" src={xoLogo} alt="XO logo"/>
                        <img className="homeLogo" src={starluxLogo} alt="starlux logo"/>
                        <img className="homeLogo" src={rhinoLogo} alt="rhinoshield logo"/>
                    </div>
                </div> 
                <div className="homeButtons">
                    <Link to="/projects" id="homeProjectButton">View Projects</Link>
                    <Link to="/about" id="homeAboutButton">About Me</Link>
                </div>
            </div>
        </div>
    )
}

export default Home;