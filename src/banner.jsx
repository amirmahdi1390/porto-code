function Banner({data}) {
   
    
    return(
        <section id="home">
        <div className="showcase">
          <div className="container">
            <div className="showcase-content">
              <div className="home-title">
                <h1>MR.</h1><br />
                <h1>{data.name}</h1>     
                <p> {data.last_name}</p><br />
                <p> {data.position}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
}
export default Banner;