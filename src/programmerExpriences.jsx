import React from "react";
function ProgrammerExpriences({ data }) {
    console.log(data
    );
  
   return(
    <section id="timeline">
    <div className="container">
      <h2 className="timeline-title text-center pt-4">Timeline</h2>
      <div className="bottom-line"></div>
      <p className="text-center lead pt-1">A timeline is a map of lessons earned, where every mistake pays its tuition and every small success becomes a beacon — together they show how persistence turns trials into trusted judgment</p>
      <div className="timeline-content py-3">
        <ul>
         {data.map((expriences)=>(
             <li>
             <div>
               <h3>{expriences.year}</h3>
               <h2>{expriences.name}</h2>
               <p>{expriences.description}</p>
             </div>
           </li>
         ))}
        </ul>
      </div>
    </div>
  </section>
   )
  }
  
  export default ProgrammerExpriences;
  