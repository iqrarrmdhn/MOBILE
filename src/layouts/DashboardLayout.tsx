import {useEffect,useRef,useState} from "react";
import {NavLink,Outlet,useLocation,useNavigate} from "react-router-dom";
import {getCurrentUser,logout} from "../services/auth";

const titles:Record<string,string>={"/dashboard":"Dashboard","/inventory":"Inventaris","/rental-price":"Harga Sewa","/users":"Pengguna"};

export default function DashboardLayout(){
  const nav=useNavigate(),loc=useLocation(),main=useRef<HTMLElement>(null),[open,setOpen]=useState(false),user=getCurrentUser();
  useEffect(()=>{setOpen(false);document.title=`${titles[loc.pathname]??"FDI NIDHI"} • FDI NIDHI`;main.current?.focus()},[loc.pathname]);
  useEffect(()=>{const k=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};window.addEventListener("keydown",k);return()=>window.removeEventListener("keydown",k)},[]);
  if(!user)return null;
  const price=user.role==="Bendum"||user.role==="Master Admin",admin=user.role==="Master Admin";
  const brand=<div className="brand"><div className="brand-mark" aria-hidden="true">N</div><div><strong>FDI NIDHI</strong><span>Inventory System</span></div></div>;
  return <div className="app-shell">
    <a className="skip-link" href="#main">Lewati ke konten utama</a>
    <header className="mobile-bar">{brand}
      <button type="button" className="menu-btn" aria-label={open?"Tutup menu":"Buka menu"} aria-expanded={open} aria-controls="sidebar" onClick={()=>setOpen(!open)}><span aria-hidden="true">{open?"✕":"☰"}</span></button>
    </header>
    {open&&<div className="scrim" aria-hidden="true" onClick={()=>setOpen(false)}/>}
    <aside id="sidebar" className={`sidebar${open?" open":""}`}>
      <div className="side-brand">{brand}</div>
      <div className="user-card"><div className="avatar" aria-hidden="true">{user.name[0]}</div><div><strong>{user.name}</strong><span>{user.role}</span></div></div>
      <nav className="side-nav" aria-label="Menu utama">
        <NavLink to="/dashboard">Dashboard</NavLink><NavLink to="/inventory">Inventaris</NavLink>
        {price&&<NavLink to="/rental-price">Harga Sewa</NavLink>}{admin&&<NavLink to="/users">Pengguna</NavLink>}
      </nav>
      <button type="button" className="logout-btn" onClick={()=>{logout();nav("/login",{replace:true})}}>Keluar</button>
    </aside>
    <main id="main" ref={main} tabIndex={-1} className="main-content"><Outlet/></main>
  </div>;
}
