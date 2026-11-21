import type {User} from "../types/User";
import {users} from "../data/dummyData";
import {credentials} from "../data/credentials";

const SESSION="fdi_nidhi_session",LOCK="fdi_nidhi_lock";
const TTL=30*60*1000,MAX_TRY=5,LOCK_MS=5*60*1000;
type Session={uid:number;token:string;exp:number;touched:number};
export type LoginResult={ok:true;user:User}|{ok:false;message:string};

const enc=new TextEncoder();
const hex=(b:ArrayBuffer)=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
async function derive(pw:string,salt:string){
  const k=await crypto.subtle.importKey("raw",enc.encode(pw),"PBKDF2",false,["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:enc.encode(salt),iterations:100000},k,256));
}
function safeEq(a:string,b:string){if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0}

// Penyimpanan aman: sesi hanya di sessionStorage (hilang saat tab ditutup), berisi id + token acak + waktu kedaluwarsa.
// Tidak ada data profil, password, ataupun hash yang disimpan di browser.
function readSession():Session|null{
  try{const s=JSON.parse(sessionStorage.getItem(SESSION)??"null") as Session|null;
    if(!s||typeof s.uid!=="number"||typeof s.token!=="string"||typeof s.exp!=="number")return null;
    if(Date.now()>s.exp){sessionStorage.removeItem(SESSION);return null}
    return s}catch{return null}
}
export function getCurrentUser():User|null{const s=readSession();return s?users.find(u=>u.id===s.uid)??null:null}
export function touchSession(){ // sliding timeout 30 menit tanpa aktivitas
  const s=readSession();if(!s||Date.now()-s.touched<10000)return;
  try{sessionStorage.setItem(SESSION,JSON.stringify({...s,touched:Date.now(),exp:Date.now()+TTL}))}catch{/* ignore */}
}
export function logout(){try{sessionStorage.removeItem(SESSION);localStorage.removeItem("fdi_nidhi_user")}catch{/* ignore */}}

function lockState():{n:number;until:number}{try{return JSON.parse(localStorage.getItem(LOCK)??"")}catch{return{n:0,until:0}}}
function setLock(v:{n:number;until:number}){try{localStorage.setItem(LOCK,JSON.stringify(v))}catch{/* ignore */}}

export async function login(email:string,password:string):Promise<LoginResult>{
  const st=lockState();
  if(st.until>Date.now())return{ok:false,message:`Terlalu banyak percobaan. Coba lagi dalam ${Math.ceil((st.until-Date.now())/60000)} menit.`};
  const key=email.trim().toLowerCase();
  const cred=credentials[key];
  // Tetap hitung hash walau email tidak ditemukan agar waktu respons seragam.
  const hash=await derive(password,cred?.salt??"fdi-nidhi:dummy");
  const user=users.find(u=>u.email.toLowerCase()===key);
  if(!cred||!user||!safeEq(hash,cred.hash)){
    const n=st.until&&st.until<=Date.now()?1:st.n+1;
    setLock(n>=MAX_TRY?{n:0,until:Date.now()+LOCK_MS}:{n,until:0});
    return{ok:false,message:"Email atau password salah."};
  }
  setLock({n:0,until:0});
  const s:Session={uid:user.id,token:crypto.randomUUID(),exp:Date.now()+TTL,touched:Date.now()};
  sessionStorage.setItem(SESSION,JSON.stringify(s));
  return{ok:true,user};
}
