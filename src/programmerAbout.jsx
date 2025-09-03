
function ProgrammerAbout({data}) {
    return(
        <section id="about">
        <div className="container">
          <h2 className="about-title text-center pt-4">About Me</h2>
          <div className="bottom-line"></div>
          <div className="about-content py-3">
            <div className="about-image">
              <img src={`../${data.name}.jpg`} alt={data.name} />
            </div>
            <div className="about-text">
              <p className="lead">{data.about}</p>
            
            </div>
          </div>
        </div>
      </section>
    )
}
export default ProgrammerAbout;