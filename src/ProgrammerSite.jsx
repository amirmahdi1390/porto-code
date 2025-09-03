import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Banner from './banner';
import ProgrammerAbout from './programmerAbout';
import ProgrammerSkills from './programmerSkills';
import ProgrammerExpriences from './programmerExpriences';
import ProgrammerProjects from './programmerProjects';
import { useParams } from 'react-router-dom';
import ProgrammerContact from './programmerContact';
import './programmerSite.css'
import MenuHam from "./menuWraper"

const ProgrammerSite = () => {
  const {programmerId} = useParams();
  console.log(programmerId);
  
    const [post, setPosts] = useState({experiences:[],programmingLanguages:[],projects:[]});
    async function getPosts() {
      let res = await axios.get(
        `https://67c4a108c4649b9551b42ae0.mockapi.io/cam01/info/${programmerId}`
      );
      console.log(res.data);
      
      setPosts(res.data);
    }
   
    useEffect(() => {
      getPosts();
    }, [programmerId]);
  return (
    <>
   
    <div className='programmer-site-page'>
      <link href="https://fonts.googleapis.com/css2?family=Anton&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500&display=swap" rel="stylesheet" />
      <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.3.1/css/all.css"
        integrity="sha384-mzrmE5qonljUremFsqc01SB46JvROS7bZs3IO2EmfFsd15uHvIt+Y8vEf7N7fWAU" crossOrigin="anonymous" />

    <MenuHam></MenuHam>
    <Banner data={post}/>
      

     <ProgrammerAbout data={post}/>{console.log(post)
     }

    <ProgrammerSkills data={post.programmingLanguages}/>
{console.log(post)
}
<ProgrammerExpriences data={post.experiences} />

    <ProgrammerProjects data={post.projects}/>

    <ProgrammerContact data={post}/>
      <footer id="footer">
        <div className="footer-content text-center">
          <p>Created  by Amir.Mahdi Sultani</p>
        </div>
      </footer>
    </div>
    </>
  );
};

export default ProgrammerSite;