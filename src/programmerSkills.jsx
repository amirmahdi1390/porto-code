import React from "react";

function ProgrammerSkills({ data }) {
    function skillRate() {
      return Math.floor(Math.random() * 100) + 1;
    }
  
    console.log(data);
  
    return (
      <section id="skills">
        <div className="container">
          <h2 className="skills-title text-center pt-4">Skills</h2>
          <div className="bottom-line"></div>
          <p className="text-center lead pt-1">
          Skills are the steady oars that carry ideas across the wide sea of problems — tend them with practice and patience, and they will row you farther than luck or shortcuts ever could
          </p>
          <div className="skills-content py-3">
            {data.map((language) => (
              <div>
                <h3>{language}</h3>
                <div className="skill-bar">
                  <div className="skill-rate" style={{ width: `${skillRate()}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
  export default ProgrammerSkills;
  