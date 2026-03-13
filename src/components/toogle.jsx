import React from 'react'
import Wrapper from "./wrapper"
import { api } from './instance'
import { Use } from './store'

const toogle = () => {
    const arr=["business","entertainment","general","health","science","sports","technology"]
    const {isdata,isgk}=Use()
    const dadu=async(e)=>{
        const {value}=e.target
       try{ isgk(true)
        const tpl=await api.get(`/everything?q=${value}&apiKey=${import.meta.env.VITE_PASS_KEY}`)
          isdata(tpl.data.articles)
       }
       catch(error){
        console.log(error)
       }
       finally{
          isgk(false)
       }


    }
  return (
    
        <Wrapper>
            <div className="flex gap-4 mt-4  ">

            
       {
           arr.map(function(val,index){
               return(
                   <button className="btn btn-soft btn-accent rounded-[4px]" value={val} onClick={dadu} key={index} >{val}</button>
                )
                
            })
        }
                </div>
        </Wrapper>
    
  )
}

export default toogle
