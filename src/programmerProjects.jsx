import React from "react";

function ProgrammerProjects({ data }) {
    console.log(data
    );
  
   return(
    <section id="work">
    <div className="container">
      <h2 className="work-title text-center pt-4">Work</h2>
      <div className="bottom-line"></div>
      <p className="text-center lead pt-1">Projects are the footprints of intention made real: imperfect, repeated, and refined — each one proves that imagination, when paired with discipline, becomes a trackable path to impact.</p>
      <div className="work-content py-3">
       {data.map((projects)=>(
         <div>
         <img src="../project.jpg" alt="projects" />
       <div>
           <h2>{projects.name}</h2>
         <p>{projects.description}</p>
       </div>
     </div>
       ))}
      </div>
    </div>
  </section>
   )
  }
  
  export default ProgrammerProjects;
  