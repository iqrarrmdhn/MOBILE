import {useEffect,useState} from "react";
import {Link,useLocation,useNavigate} from "react-router-dom";
import {login} from "../services/auth";

export default function Login(){
  const nav=useNavigate(),loc=useLocation();
  const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[show,setShow]=useState(false),[busy,setBusy]=useState(false);
  const [error,setError]=useState(loc.state?.expired?"Sesi berakhir. Silakan masuk kembali.":"");
  useEffect(()=>{document.title="Masuk • FDI NIDHI"},[]);
  async function submit(e:React.FormEvent){
    e.preventDefault();setBusy(true);setError("");
    const r=await login(email,password);setBusy(false);
    if(!r.ok){setError(r.message);return}
    nav(loc.state?.from??"/dashboard",{replace:true});
  }
  return <div className="auth-page">
    <a className="skip-link" href="#main">Lewati ke formulir</a>
    <div className="auth-side"><Link className="auth-logo" to="/">FDI NIDHI</Link><div><span className="eyebrow">INVENTORY MANAGEMENT</span><p className="auth-title">Kelola aset FDI dengan lebih mudah.</p><p>Satu tempat untuk inventaris, harga sewa, dan pengelolaan pengguna.</p></div></div>
    <main id="main" className="auth-form-wrap"><form className="auth-form" onSubmit={submit} aria-labelledby="login-h">
      <Link to="/">← Kembali</Link><h1 id="login-h">Selamat datang</h1><p className="muted">Masuk menggunakan akun yang terdaftar.</p>
      <label>Email<input type="email" name="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} placeholder="contoh@fdi.com" required aria-invalid={!!error} aria-describedby={error?"login-err":undefined}/></label>
      <label>Password<span className="pw-row"><input type={show?"text":"password"} name="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Masukkan password" required aria-invalid={!!error} aria-describedby={error?"login-err":undefined}/>
        <button type="button" className="pw-toggle" aria-pressed={show} onClick={()=>setShow(!show)}>{show?"Sembunyikan":"Tampilkan"}</button></span></label>
      <div id="login-err" role="alert" className={error?"error-box":"sr-only"}>{error}</div>
      <button className="btn btn-primary full" disabled={busy}>{busy?"Memeriksa…":"Masuk ke Sistem"}</button>
      <div className="demo-box"><strong>Akun demo</strong><span>sekum@fdi.com • 123456</span><span>bendum@fdi.com • 123456</span><span>admin@fdi.com • 123456</span></div>
    </form></main>
  </div>;
}
