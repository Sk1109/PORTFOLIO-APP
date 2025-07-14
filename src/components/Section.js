import React from 'react'
import './styles/Section.scss'
import pf2 from './assets/cllg.png'

const Section=()=>{
    return(
        <div className='sections'>
            
            <div className="sections__container">
                <div className="section__img">
                    <img src={pf2} alt="" />
                </div>

                <div className="section__content">
                    <h1> Sourabh Kumar</h1>
                    
                    {/* <p>A highly motivated Computer Science graduate (B.Tech, 2025) having a solid foundation in
                       software development, data analysis, and problem-solving. Skilled in building responsive
                       web applications, managing databases, and implementing eﬃcient algorithms. A quick
                       learner with a strong passion for technology and innovation, eager to contribute to
                       impactful projects and grow in a dynamic, growth-oriented professional environment.
                    </p> */}

                    <p>Experienced in FullStack Development</p>
                    <p>JavaScript Development</p>
                    <p>Java</p>
                    <p>HTML</p>
                    <p>CSS</p>
                    <p>React.js</p>



                </div>
            </div>

        </div>
    )
}

export default Section;