import { createContext } from "react";
import { useContext } from "react";
import { useState } from "react";
const Mycontext=createContext()

const Provider=({children})=>{
     const [data,isdata]=useState([])
     const [gk,isgk]=useState(false)
     const value={
        data,
        isdata,
        gk,
        isgk
     }
    return(
        <Mycontext.Provider value={value}>
            {children}
        </Mycontext.Provider>
    )

}
const Use=()=>{
    return useContext(Mycontext)
}
export  {Provider,Use}