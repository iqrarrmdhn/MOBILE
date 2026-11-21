import {useEffect} from "react";
import {Navigate,Outlet,useLocation,useNavigate} from "react-router-dom";
import {getCurrentUser,logout,touchSession} from "../services/auth";
import type {Role} from "../types/User";

export default function ProtectedRoute({roles}:{roles?:Role[]}){
  const loc=useLocation(),nav=useNavigate(),u=getCurrentUser();
  useEffect(()=>{
    const touch=()=>touchSession();
    window.addEventListener("click",touch);window.addEventListener("keydown",touch);touch();
    const t=setInterval(()=>{if(!getCurrentUser()){logout();nav("/login",{replace:true,state:{expired:true}})}},15000);
    return()=>{window.removeEventListener("click",touch);window.removeEventListener("keydown",touch);clearInterval(t)};
  },[nav]);
  if(!u)return <Navigate to="/login" replace state={{from:loc.pathname}}/>;
  if(roles&&!roles.includes(u.role))return <Navigate to="/dashboard" replace/>;
  return <Outlet/>;
}
