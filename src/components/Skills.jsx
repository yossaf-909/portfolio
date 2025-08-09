import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
export default function Skills() {
    return (
    <section id="skills" className="skills-section">
        
        <div className="s1-skills">
        <h2 className="skills-title">Who I Am</h2>
        <p className="skills-p">I'm a skilled web developer specializing in creating dynamic and high-quality websites. I have strong expertise in UI/UX design, delivering visually appealing and user-friendly interfaces. I work efficiently and quickly, ensuring projects are completed on time with excellent results.</p>
        </div>
        <div className="image-wrapper">
            <img className="skills-img1" src="/images/img1.png" alt="#" />
        </div>
    
<div className="link-skills l-s1">
    {/* //////////////////// */}
    <div className="div-text">
<button class="Btn" onClick={() => window.open("#", "_blank", "noopener,noreferrer")}>
 <span class="svgContainer">
    <FontAwesomeIcon icon={faLinkedinIn} className="i-1 ii1"/>
 </span>
 <span class="BG"></span>
 <h2 className="text-skills">LinKedin</h2>
</button>

</div>
    {/* //////////////////// */}


    {/* //////////////////// */}
<button class="Btn" onClick={() => window.open("https://www.instagram.com/kirito._0x?igsh=MWFoaWdwbWFzNDI4NA==", "_blank", "noopener,noreferrer")}>
 <span class="svgContainer">
    <FontAwesomeIcon icon={faInstagram} className="i-1"/>
 </span>
 <span class="BG"></span>
  <h2 className="text-skills">Instagram</h2>
</button>
    {/* //////////////////// */}

    
    {/* //////////////////// */}
<button class="Btn"  onClick={() => window.open("https://wa.me/201115371102", "_blank", "noopener,noreferrer")}>
 <span class="svgContainer">
    <FontAwesomeIcon icon={faWhatsapp} className="i-1"/>
 </span>
 <span class="BG"></span>
  <h2 className="text-skills">Whatsapp</h2>
</button>
    {/* //////////////////// */}


</div>


    </section>
);
}
