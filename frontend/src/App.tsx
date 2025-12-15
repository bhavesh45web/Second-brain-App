import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { Landingpage, Signup, Login} from './components/landingpage';
import {Mainpage, Addcontent} from './components/Mainpagecomponents';
import { StateProvider } from './states/states';

// import { Button } from './components/button';

//we will use vector database and embeddings here

// interface Auth {
//   username: string;
//   password: string;
//   [key: string]: string; // important
// }

function App() {
  return <>
  <BrowserRouter>
  <StateProvider>
    <Routes>
      <Route path='/' element={<Landingpage/>}>

      <Route path='user/signup' element={<Signup/>}/>
      <Route path='user/login' element={<Login/>}/>
      </Route> 

      <Route path='/user/mainpage' element={<Mainpage/>}>
      <Route path='addcontent' element={<Addcontent/>}/>
      </Route>

    </Routes>
    </StateProvider>
  </BrowserRouter> 

   </>
}



export default App;