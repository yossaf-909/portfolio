import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faHtml5 } from '@fortawesome/free-brands-svg-icons'
import { faCss3Alt } from '@fortawesome/free-brands-svg-icons';
import { faNodeJs } from '@fortawesome/free-brands-svg-icons';
import { faReact } from '@fortawesome/free-brands-svg-icons';
const Projects = () => {
  return (
    <>
    <section id='experience' className='projects-section'>
        <div className='projects-container'>

            <div className='projects-p'>
            <h2 className='projects-title'> Experience</h2>
        <h4>Front-End Developer - Personal & Training Projects</h4>
<h2>(2024 - Present)</h2>

<p>Designed and developed modern, interactive user interfaces using <h2>
  <div className='link-skills'>
            
            
           
    <button class="Btn2 btn-M">
      <svg xmlns="http://www.w3.org/2000/svg" height="1.5em" viewBox="0 0 448 512" class="svgIcon">
      <FontAwesomeIcon icon={faHtml5}  className='i-project' />
      </svg>
      <span class="text">HTML5</span>
    </button>
{/* //////////// */}
    <button class="Btn2 btn-M">
      <svg xmlns="http://www.w3.org/2000/svg" height="1.5em" viewBox="0 0 448 512" class="svgIcon">
      <FontAwesomeIcon icon={faCss3Alt}   className='i-project'/>
      </svg>
      <span class="text">CSS3</span>
    </button>
{/* //////////// */}
    <button class="Btn2 btn-M">
      <svg xmlns="http://www.w3.org/2000/svg" height="1.5em" viewBox="0 0 448 512" class="svgIcon">
      <FontAwesomeIcon icon={faNodeJs}  className='i-project' />
      </svg>
      <span class="text">Node.Js</span>
    </button>
{/* //////////// */}
    <button class="Btn2 btn-M">
      <svg xmlns="http://www.w3.org/2000/svg" height="1.5em" viewBox="0 0 448 512" class="svgIcon">
      <FontAwesomeIcon icon={faReact}  className='i-project' />
      </svg>
      <span class="text">React</span>
    </button>

        </div> </h2></p>

<p>
Specialized in crafting clean, visually appealing, and user-friendly <h2 style={{display: 'inline'}}>UI/UX</h2> designs that enhance overall user satisfaction.</p>

<p>Programmed dynamic visual effects using CSS Animations and large-scale box-shadow lighting effects.</p>

<p>Built dark-themed, wave-like animated gradient backgrounds to simulate a flowing water effect.</p>

<p>Optimized performance and user experience by structuring clean code and reducing page load times.</p>

<p>Developed fully responsive websites that work seamlessly across all devices.</p>

<h2>Educational Contributions & Self-Development</h2>

<p>Completed multiple training projects through platforms like freeCodeCamp and YouTube Tutorials.</p>

<p>Applied Responsive Design principles and Component-Based Architecture in projects.</p>

<p>Enhanced problem-solving skills and fast learning abilities by building projects from scratch.</p>

            </div>

        <div className="image-wrapper">
            <img className="img2" src="images/img2.png" alt="#" />
        </div>


        </div>

      





























    </section>
    </>
  )
}

export default Projects