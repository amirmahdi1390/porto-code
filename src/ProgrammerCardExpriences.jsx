
function ProgrammerCardExpriences({data}) {
    console.log(data);
    
    return(
        <div className="card-section" id="experience">
        <div className="card-content">
          <div className="card-subtitle">WORK EXPERIENCE</div>
          <div className="card-timeline">
            {data.map((expriences)=>(
               <>
               
                <div className="card-item" data-year={expriences.year}>
                <div className="card-item-title">{expriences.name}</div>
                <div className="card-item-desc">{expriences.description}</div>
                </div>
               </>
            ))}
            </div>
          </div>
        </div>
    )
}
export default ProgrammerCardExpriences;