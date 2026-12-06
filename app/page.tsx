"use client";
import { useState } from "react";

export default function Home() {
  const [file,setFile] = useState<File|null>(null);
  const [preview,setPreview] = useState("");
  const [prompt,setPrompt] = useState("The camera slowly moves closer. The character smiles, blinks naturally and gently turns toward the camera. Natural realistic movement.");
  const [duration,setDuration] = useState("5");
  const [ratio,setRatio] = useState("16:9");
  const [audio,setAudio] = useState(true);
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("Upload a scene image to animate it.");
  const [video,setVideo] = useState("");
  const [cost,setCost] = useState("");
  function choose(f?:File) {
    if(!f) return;
    if(!["image/png","image/jpeg","image/jpg"].includes(f.type)){setMessage("Please choose a PNG or JPG image.");return;}
    if(f.size>10*1024*1024){setMessage("Image must be 10 MB or smaller.");return;}
    setFile(f); setPreview(URL.createObjectURL(f)); setVideo(""); setMessage("Image ready. Add a motion prompt and generate a short clip.");
  }
  async function animate() {
    if(!file){setMessage("Please upload a scene image first.");return;}
    setBusy(true);setVideo("");setMessage("Sending your scene to the video engine. This can take a few minutes.");
    try {
      const data=new FormData();data.append("image",file);data.append("prompt",prompt);data.append("duration",duration);data.append("aspectRatio",ratio);data.append("generateAudio",String(audio));
      const res=await fetch("/api/animate",{method:"POST",body:data});
      const json=await res.json();
      if(!res.ok) throw new Error(json.error||"Video generation failed.");
      const bytes=Uint8Array.from(atob(json.video),c=>c.charCodeAt(0));
      const url=URL.createObjectURL(new Blob([bytes],{type:"video/mp4"}));
      setVideo(url);setCost(json.note||"");setMessage("Your AI video clip is ready!");
    } catch(e:any) {setMessage(e.message||"Something went wrong.");}
    finally {setBusy(false);}
  }
  return <main>
    <header><div className="logo">✦ Scene<span>Spark</span></div><span className="version">VERSION 2.0 · VIDEO ENGINE TEST</span></header>
    <section className="intro"><p className="eyebrow">FROM STORYBOARD TO MOTION</p><h1>Bring your scene to life.</h1><p>Upload a scene image, describe the movement, and generate a real AI video clip.</p></section>
    <div className="layout">
      <section className="panel">
        <h2>① Choose your scene image</h2>
        <label className="upload">
          {preview?<img src={preview} alt="Selected scene"/>:<div className="uploadempty"><b>＋ Upload an image</b><small>PNG or JPG · up to 10 MB</small></div>}
          <input type="file" accept="image/png,image/jpeg" onChange={e=>choose(e.target.files?.[0])}/>
        </label>
        <h2>② Describe the motion</h2>
        <label className="label" htmlFor="motion">Motion prompt</label>
        <textarea id="motion" value={prompt} onChange={e=>setPrompt(e.target.value)} maxLength={2500}/>
        <div className="controls">
          <div><label className="label">Clip length</label><select value={duration} onChange={e=>setDuration(e.target.value)}><option value="5">5 seconds</option><option value="10">10 seconds</option></select></div>
          <div><label className="label">Aspect ratio</label><select value={ratio} onChange={e=>setRatio(e.target.value)}><option>16:9</option><option>9:16</option><option>1:1</option></select></div>
        </div>
        <label className="check"><input type="checkbox" checked={audio} onChange={e=>setAudio(e.target.checked)}/> Generate synchronized audio (if supported)</label>
        <button className="primary" onClick={animate} disabled={busy}>{busy?"Generating your clip…":"✦ Generate AI video"}</button>
        <p className="status">{busy?<i className="spinner"/>:<i className="dot"/>}{message}</p>
      </section>
      <section className="panel">
        <h2>③ Your video</h2>
        <div className="videoarea">
          {video?<video src={video} controls playsInline/>:preview?<img src={preview} alt="Scene preview"/>:<div className="placeholder"><span>▶</span><b>Your video will appear here</b><small>Start by uploading an image</small></div>}
        </div>
        {video&&<a className="download" href={video} download="scenespark-clip.mp4">⬇ Download MP4 clip</a>}
        <div className="costbox"><b>Cost control</b><p>This calls a paid video API. Check the provider balance and estimated cost before generating. Start with one 5-second test.</p>{cost&&<small>{cost}</small>}</div>
        <div className="tip"><b>How this version works</b><p>This is the first live-rendering step: image + motion prompt → AI video clip. The next stage will connect text-to-image so SceneSpark can create the scene image from your story automatically.</p></div>
      </section>
    </div>
    <footer>SceneSpark prototype · API key stays on the server · Never paste secret keys into this page</footer>
  </main>;
}
