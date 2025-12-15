import '../App.css'
import { useContext } from 'react';

import {useNavigate, Outlet } from "react-router-dom";
import {StateContext } from "../states/states";

function Mainpage(){

  const navigate = useNavigate();
  //@ts-ignore
  const { username } = useContext(StateContext);

  return <div>
    <div id='mainpagenav'>

      <div className='logo'></div>
      <div id='greetname'>{username}'s Second Brain</div>

      <button id='logout' onClick={() => navigate("/")}>Logout</button>
    </div>

    <div id='otherbtns'>
      <button className='selecttask'>My Content</button>
    <button className='selecttask' onClick={() => navigate("/user/mainpage/addcontent")}>+ Add Content</button>
    </div>
    <Outlet/>
  </div>
}

function Addcontent(){

  const navigate = useNavigate();

  return <div>

  <div id='addcontent'>
    <form onSubmit={Addcontent}>

  <div className='contentinputdiv'>Title
    <input type="text" name='title' className='contentinfo' required/>
  </div>    

  <div className='contentinputdiv'>Link
    <input type="text" name="link" className='contentinfo' required/>
  </div>

  <button id='addcontentbtn'>Add</button>
  </form>

  <button id='backcontentpage' onClick={() => navigate('/user/mainpage')}>Back</button>
  </div>
  </div>
}

export { Addcontent, Mainpage}