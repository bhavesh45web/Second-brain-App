import { useState } from "react";
import { createContext } from "react";
// import { atom } from "recoil";

// const authstate = atom({
//     key : 'authstate',
//     default : {
//         username : "",
//         password : ""
//     }
// });

// const nametitle = atom({
//     key : 'nametitle',
//     default : ""
// });
//@ts-ignore
const StateContext = createContext();
//@ts-ignore

function StateProvider({children}) {
    const [authdata, setauthdata] = useState({
        username : "",
        password : ""
    });

    const [username, setusername] = useState("");

    return <StateContext.Provider value={{authdata, setauthdata, username, setusername}}>
        {children}
    </StateContext.Provider>
} 

export { StateProvider, StateContext }
