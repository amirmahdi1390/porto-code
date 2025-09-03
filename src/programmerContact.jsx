import React from "react";

function ProgrammerContact({ data }) {
    console.log(data
    );
  
   return(
    <section id="contact">
    <div className="container">
      <h2 className="contact-title text-center pt-4">Contact</h2>
      <div className="bottom-line"></div>
      <p className="text-center lead pt-1">A single message can be the spark that lights a lasting partnership — reach out, for connections turn solitary ambitions into shared work that matters beyond any one of us</p>
      <div className="contact-content py-3">
        <div className="text-center">
          <a href={data.facebook} target="_blank">
            <i className="fab fa-facebook fa-4x"></i>
          </a>
        </div>
        <div className="text-center">
          <a href={data.linkedin} target="_blank" >
            <i className="fab fa-linkedin fa-4x"></i>
          </a>
        </div>
        <div className="text-center">
          <a href={data.github} target="_blank">
            <i className="fab fa-github-square fa-4x"></i>
          </a>
        </div>
      </div>
      <div className="contact-address">
        <div className="text-center py-2">
          <i className="fas fa-envelope fa-3x my-1"></i>
          <p>{data.email}</p>
        </div>
        <div className="text-center py-2">
          <i className="fas fa-phone fa-3x my-1"></i>
          <p>{data.number}</p>
        </div>
      </div>
    </div>
  </section>

   )
  }
  
  export default ProgrammerContact;
  