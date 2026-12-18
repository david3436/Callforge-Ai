 "use client";
import { useEffect, useMemo, useRef, useState } from "react";
import "./style.css";

type Character = { id:number; name:string; type:string; color:string; initials:string };
const characters:Character[] = [
 {id:1,name:"Alex",type:"Friendly",color:"linear-gradient(145deg,#3c83ff,#7a5cff)",initials:"A"},
 {id:2,name:"Maya",type:"Confident",color:"linear-gradient(145deg,#ff6b9a,#9b5cff)",initials:"M"},
 {id:3,name:"Jordan",type:"Funny",color:"linear-gradient(145deg,#00bfa6,#397bff)",initials:"J"},
 {id:4,name:"Sofia",type:"Dramatic",color:"linear-gradient(145deg,#ff9a44,#ed4f7a)",initials:"S"},
 {id:5,name:"Noah",type:"Calm",color:"linear-gradient(145deg,#5264a9,#36b9bd)",initials:"N"},
 {id:6,name:"Ava",type:"Playful",color:"linear-gradient(145deg,#b35cff,#ff79c6)",initials:"A"}
];
export default function Home(){
 const [tab,setTab]=useState("Create");
 const [a,setA]=useState<number|null>(1),[b,setB]=useState<number|null>(2);
 const [photoA,setPhotoA]=useState<string|null>(null),[photoB,setPhotoB]=useState<string|null>(null);
 const [scriptA,setScriptA]=useState("Hey! Is this really you?");
 const [scriptB,setScriptB]=useState("Of course! What a surprise!");
 const [style,setStyle]=useState("Funny reaction");
 const [voice,setVoice]=useState("Natural");
 const [status,setStatus]=useState("");
 const [history,setHistory]=useState<string[]>([]);
 const fileA=useRef<HTMLInputElement>(null),fileB=useRef<HTMLInputElement>(null);
 const selectedA=characters.find(c=>c.id===a), selectedB=characters.find(c=>c.id===b);
 useEffect(()=>{if("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(()=>{});},[]);
 function upload(which:"a"|"b",file?:File){
   if(!file)return;
   const url=URL.createObjectURL(file);
   which==="a"?setPhotoA(url):setPhotoB(url);
 }
 function makeClip(){
   setStatus("Your video workspace is ready. Connect a video-generation provider to render a real MP4.");
   setHistory(h=>[`${style} · ${new Date().toLocaleString()}`,...h]);
   setTab("Preview");
 }
 return <main className="shell">
  <header className="top"><div className="brand"><span className="brandMark">✦</span><div><b>CALLFORGE</b><small>AI VIDEO STUDIO</small></div></div><span className="free">FREE</span></header>
  <section className="hero"><div className="eyebrow">CREATE · ANIMATE · SHARE</div><h1>Make every<br/><em>call a story.</em></h1><p>Create fictional AI video-call scenes with characters, photos and dialogue.</p><div className="heroPills"><span>✦ AI characters</span><span>▣ 9:16 format</span><span>♡ Free to start</span></div></section>
  <nav className="tabs">{["Create","Characters","Preview","My videos"].map(t=><button key={t} className={tab===t?"active":""} onClick={()=>setTab(t)}>{t}</button>)}</nav>
  {tab==="Create"&&<section className="panel">
    <div className="sectionHead"><div><small>01 / CAST</small><h2>Choose your people</h2></div><span className="step">2 PEOPLE</span></div>
    <div className="people">
      {[{label:"PERSON 1",value:a,set:setA,photo:photoA,ref:fileA,which:"a" as const},{label:"PERSON 2",value:b,set:setB,photo:photoB,ref:fileB,which:"b" as const}].map((p,i)=><div className="person" key={p.label}>
        <div className="personTop"><span>{p.label}</span><button onClick={()=>p.ref.current?.click()}>＋ Upload photo</button></div>
        <input ref={p.ref} type="file" accept="image/*" hidden onChange={e=>upload(p.which,e.target.files?.[0])}/>
        <div className="avatar" style={{background:p.photo?"#20283a":(characters.find(c=>c.id===p.value)?.color||"#252c40")}}>{p.photo?<img src={p.photo} alt="Uploaded portrait"/>:<strong>{characters.find(c=>c.id===p.value)?.initials||"?"}</strong>}</div>
        <select value={p.value??""} onChange={e=>{p.set(e.target.value?Number(e.target.value):null);p.which==="a"?setPhotoA(null):setPhotoB(null)}}><option value="">Choose AI character</option>{characters.map(c=><option value={c.id} key={c.id}>{c.name} — {c.type}</option>)}</select>
      </div>)}
    </div>
    <div className="sectionHead next"><div><small>02 / SCRIPT</small><h2>Write the conversation</h2></div></div>
    <label className="fieldLabel">PERSON 1 SAYS</label><textarea value={scriptA} onChange={e=>setScriptA(e.target.value)} maxLength={240}/>
    <label className="fieldLabel">PERSON 2 SAYS</label><textarea value={scriptB} onChange={e=>setScriptB(e.target.value)} maxLength={240}/>
    <div className="twoFields"><div><label className="fieldLabel">VIDEO STYLE</label><select value={style} onChange={e=>setStyle(e.target.value)}><option>Funny reaction</option><option>Dramatic</option><option>Friendly chat</option><option>Surprise call</option><option>Custom</option></select></div><div><label className="fieldLabel">VOICE STYLE</label><select value={voice} onChange={e=>setVoice(e.target.value)}><option>Natural</option><option>Energetic</option><option>Calm</option><option>Expressive</option></select></div></div>
    <button className="primary" onClick={makeClip} disabled={!scriptA.trim()||!scriptB.trim()}>Create video concept <span>↗</span></button>
    <p className="fine">This starter prepares your scene. Actual talking-face video rendering activates after an AI video provider is connected.</p>
  </section>}
  {tab==="Characters"&&<section className="panel"><div className="sectionHead"><div><small>CHARACTER LIBRARY</small><h2>Pick your cast</h2></div><span className="step">6 STARTER CAST</span></div><p className="muted">Starter character profiles for your video concepts. AI-generated portraits can be added when an image-generation provider is connected.</p><div className="characterGrid">{characters.map(c=><button className="character" key={c.id} onClick={()=>{if(a===null||a===1)setA(c.id);else setB(c.id);setTab("Create")}}><div className="characterFace" style={{background:c.color}}>{c.initials}</div><b>{c.name}</b><small>{c.type}</small><span>Select ↗</span></button>)}</div></section>}
  {tab==="Preview"&&<section className="panel"><div className="sectionHead"><div><small>SCENE PREVIEW</small><h2>Your video-call layout</h2></div><span className="step">9:16</span></div><div className="callPreview"><div className="callHalf" style={{background:selectedA?.color||"#27314c"}}>{photoA?<img src={photoA} alt="Person one"/>:<b>{selectedA?.name||"Person 1"}</b>}<span>{scriptA}</span></div><div className="callHalf" style={{background:selectedB?.color||"#3b2850"}}>{photoB?<img src={photoB} alt="Person two"/>:<b>{selectedB?.name||"Person 2"}</b>}<span>{scriptB}</span></div><div className="callControls">● LIVE-STYLE MOCKUP　　◉　　⌕</div></div>{status&&<div className="notice">{status}</div>}<button className="primary" onClick={()=>setStatus("Rendering is not enabled yet. Add a compatible video-generation API to export a real MP4.")}>Render MP4 <span>↗</span></button><p className="fine">Preview is a layout mockup, not a generated video. No real call is placed.</p></section>}
  {tab==="My videos"&&<section className="panel"><div className="sectionHead"><div><small>YOUR WORKSPACE</small><h2>My videos</h2></div></div>{history.length?history.map((h,i)=><div className="history" key={i}>▣　{h}<span>Concept</span></div>):<div className="empty">✦<h3>Your creations will appear here</h3><p>Build a scene in Create to add it to your workspace.</p><button className="secondary" onClick={()=>setTab("Create")}>Start creating</button></div>}</section>}
  <footer><div className="footerLogo">✦ CALLFORGE AI</div><p>Made for imagination. AI-generated scenes should be clearly identified and use faces and voices with permission.</p><small>Starter app · Free to use · No subscriptions</small></footer>
 </main>
}
