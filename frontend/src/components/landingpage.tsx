import '../App.css'
import { useContext } from 'react';
import { useNavigate, Outlet} from "react-router-dom";

import { StateContext} from '../states/states';

function Landingpage(){
  const navigate = useNavigate();

  return <div id='landingpage'>
    <div id='landingnav'>

      <div className='logo'></div>
      <div id='greet'>My Brain App</div>

    <div id='select_auth'>
      <button onClick={() => navigate("/user/signup")} className='selectauth'>Signup</button>
      <button onClick={() => navigate("/user/login")} className='selectauth'>Login</button>
    </div>
    </div>
    <Outlet/>
  </div>
}

function Login(){
  //@ts-ignore
  
  const { authdata, setauthdata, setusername } = useContext(StateContext);


  const navigate = useNavigate();

  async function submitauth(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    let res = await fetch("http://localhost:3000/user/login",{
      method :"POST",
      headers : {
        "Content-Type" : "application/json",
      },
      body : JSON.stringify(authdata)
  });

    res = await res.json();
    //@ts-ignore
    if(res.succeed === false) alert("You are trying to login with invalid credentials");

    //@ts-ignore

    if(res.succeed === true) {
      setusername(authdata.username);
      setauthdata({
        username : '',
        password : ''
      });

      navigate("/user/mainpage");
    }
  }
  function changeform(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    //@ts-ignore
    setauthdata((prev) => ({...prev, [name] : value}));
  }

  return <div className='authcomponent'>

      <form onSubmit={submitauth}>
      <div className='authinputdiv'>
      Username
      <input type="text" name="username"  onChange={changeform} value={authdata.username} className='authinput' required/>
      </div>

      <div className='authinputdiv'>
      Password
      <input type="password"  name="password" onChange={changeform} value={authdata.password} className='authinput' required/>
      </div>

      <button type='submit' className='authbtn'>Login</button>
     
    </form>
  </div>
}

function Signup(){
  //@ts-ignore
  const { authdata, setauthdata, setusername }= useContext(StateContext);

  const navigate = useNavigate();

  async function submitauth(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    let res = await fetch("http://localhost:3000/user/signup",{
      method :"POST",
      headers : { "Content-Type" : "application/json" },
      body : JSON.stringify(authdata)
  });

    res = await res.json();

      //@ts-ignore
    if(res.succeed === false) alert("The user already have an account");

      //@ts-ignore
    if(res.succeed === true) {
      setusername(authdata.username);
      setauthdata({
        username : '',
        password : ''
      });
      //@ts-ignore
      localStorage.setItem('token', res.token);
      navigate("/user/mainpage");
    }
  }

  function changeform(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    //@ts-ignore

    setauthdata((prev) => ({...prev, [name] : value}));
  }

   return <div className='authcomponent'>

     <form onSubmit={submitauth}>
      <div>
        <div className='authinputdiv'>
        Username
       <input type="text" name="username"  onChange={changeform} value={authdata.username} className='authinput' required/>
        </div>

        <div className='authinputdiv'>
         Password
       <input type="password" name="password" onChange={changeform}  value={authdata.password} className='authinput' required/>
       </div>

        <button type='submit' className='authbtn'>Sign up</button>
      </div>  
     
    </form>
  </div>
}


export { Login, Signup, Landingpage}