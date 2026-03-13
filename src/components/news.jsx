import { use, useEffect, useState } from 'react'
import Wrapper from "./wrapper"
import {api} from "../components/instance"
import { Use } from './store'
import Loader from "./loader"
const news = () => {
    //49e0e9574f4e44b08060ec10f18075b0
    return(
        <Wrapper>
      
    <Render />
</Wrapper>
   )
   
}
const Render=()=>{
    const {data,isdata,gk,isgk}=Use()
    

    const nm=async()=>{
        
      try{isgk(true)
        const GET= await api.get(`/everything?q=business&apiKey=${import.meta.env.VITE_PASS_KEY}`)
    console.log(GET.data.articles)
    isdata(GET.data.articles)
      }
      catch (error){
        console.log(error)
      }
      finally{
    isgk(false)
      }
    }
    useEffect(()=>{
        nm()

    },[])
    
    if(gk) return <Loader/>
   
  return (
    
<div className="grid lg:grid-cols-4 gap-3 sm:grid-cols-1 md:grid-cols-3  bg-gray-900">
{data.map(function(value,index){
    if(!value?.description) return null;
    return(
    <div className="mt-3"  key={index}>
        <div className="card bg-base-100 h-90 w-full shadow-sm">
  <figure>
    <img
      src={value?.urlToImage
}
      alt="Shoes" className="aspect-video bg-cover" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      <a href={value?.url} className="text-blue-700 line-clamp-2">{value?.author}</a>
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <div>
    <p className="line-clamp-3">{value?.description}</p>
    </div>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">Fashion</div>
      <div className="badge badge-outline">Products</div>
    </div>
  </div>
</div>
      
    </div>
)})}
</div>
    
    )
  

}

export default news
