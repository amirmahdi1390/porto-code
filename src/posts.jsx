import axios from "axios";
import React, { useEffect, useState } from "react";
import ButtonController from "./ButtonController";   
import ProgrammerCardExpriences from "./ProgrammerCardExpriences";
import ProgrammerCardContact from "./programmerCardContact";
import './posts.css'
import MenuHam from "./menuWraper";


  // document.body.style.color = "#2b2c48";
  // document.body.style.fontFamily = '"Jost", sans-serif';
  // document.body.style.backgroundImage =
  //   'url("https://images.unsplash.com/photo-1566738780863-f9608f88f3a9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2378&q=80")';
  // document.body.style.backgroundRepeat = "no-repeat";
  // document.body.style.backgroundSize = "cover";
  // document.body.style.backgroundPosition = "center";
  // document.body.style.backgroundAttachment = "fixed";
  // document.body.style.minHeight = "100vh";
  // document.body.style.display = "flex";
  // document.body.style.flexWrap = "wrap";
  // document.body.style.padding = "20px";

function Posts({ postName }) {
  const [post, setPosts] = useState([]);
  const [imageErrors, setImageErrors] = useState({});

  async function getPosts() {
    let res = await axios.get(
      "https://67c4a108c4649b9551b42ae0.mockapi.io/cam01/info"
    );
    setPosts(res.data);
  }
 
  useEffect(() => {
    getPosts();
    
  }, []);

  return (
    <>
 
    <div className="containerw posts-page">
      
      {post.map((post) => (
        <div className="card" data-state="#about" key={post.id}>
          <div className="card-header">
            <div
              className="card-cover"
              style={{
                backgroundImage: imageErrors[post.id]
                  ? "url(../person.png)"
                  : `url(../${post.name}.jpg)`,
              }}
            >
              <img
                style={{ display: "none" }}
                src={`../${post.name}.jpg`}
                onError={() => {
                  setImageErrors((prev) => ({ ...prev, [post.id]: true }));
                }}
                alt="hidden"
              />
            </div>
            <img
              className="card-avatar"
              src={`../${post.name}.jpg`}
              alt="person"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "../person.png";
              }}
            />
            <h1 className="card-fullname">
              {post.name} {post.last_name}
            </h1>
            <h2 className="card-jobtitle">{post.position}</h2>
          </div>
          <div className="card-main">
            <div className="card-section is-active" id="about">
              <div className="card-content">
                <div className="card-subtitle">ABOUT</div>
                <p className="card-desc">{post.about}.</p>
              </div>
            </div>
            {console.log(post.id)
            }
      <ProgrammerCardExpriences data={post.experiences}/>
  <ProgrammerCardContact number={post.number} location={post.location} email={post.email} id={post.id}/>
           
            <ButtonController/>
          </div>
        </div>
      ))}
     
    </div>
    <MenuHam></MenuHam>
    </>
  );
}

export default Posts;