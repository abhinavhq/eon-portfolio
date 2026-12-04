"use client";
import {useEffect,useState} from "react";
export function IntroLoader(){
  const [show,setShow]=useState(false);
  useEffect(()=>{
    if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    try {if(sessionStorage.getItem("eon-entry"))return;sessionStorage.setItem("eon-entry","1");}catch{}
    setShow(true);const timer=setTimeout(()=>setShow(false),760);return ()=>clearTimeout(timer);
  },[]);
  return show?<div aria-hidden="true" className="entry-mark">永遠 / EON</div>:null;
}