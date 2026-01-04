
import React,{useState} from 'react'

const uid=()=>crypto.randomUUID()

const ranks=[
  {name:'Bronze',min:0,max:899},
  {name:'Silver',min:900,max:2099},
  {name:'Gold',min:2100,max:3599},
  {name:'Platinum',min:3600,max:5399},
  {name:'Diamond',min:5400,max:7499},
  {name:'Crimson',min:7500,max:9999},
  {name:'Iridescent',min:10000,max:10000},
  {name:'Top 250',min:10001,max:99999},
]

function rankInfo(sr){
  const r=ranks.find(x=>sr>=x.min&&sr<=x.max)||ranks[ranks.length-1]
  if(r.name==='Iridescent'||r.name==='Top 250')
    return{label:r.name,progress:100,prev:ranks[ranks.indexOf(r)-1]?.name,next:null}
  const step=(r.max-r.min+1)/3
  const idx=Math.floor((sr-r.min)/step)
  const div=['I','II','III'][idx]
  const label=`${r.name} ${div}`
  const prev=idx>0?`${r.name} ${['I','II','III'][idx-1]}`:ranks[ranks.indexOf(r)-1]?.name
  const next=idx<2?`${r.name} ${['I','II','III'][idx+1]}`:ranks[ranks.indexOf(r)+1]?.name
  return{
    label,
    prev,
    next,
    progress:Math.round(((sr-(r.min+step*idx))/step)*100)
  }
}

export default function App(){
  const [sr,setSR]=useState(Number(localStorage.getItem('sr'))||0)

  const info=rankInfo(sr)

  function changeSR(v){
    const n=Math.max(0,sr+v)
    localStorage.setItem('sr',n)
    setSR(n)
  }

  return(
    <div style={{padding:24,maxWidth:700,margin:'0 auto'}} className="grid">
      <div className="card">
        <h2>Ranked Overview</h2>
        <h3>{info.label}</h3>
        <div className="progress">
          <div className="bar" style={{width:`${info.progress}%`}}></div>
        </div>
        <small>Progress to next rank: {info.progress}%</small>
        <p><small>Previous: {info.prev||'—'}</small></p>
        <p><small>Next: {info.next||'Max Rank'}</small></p>
        <div style={{display:'flex',gap:8}}>
          <button onClick={()=>changeSR(100)}>+100 SR</button>
          <button onClick={()=>changeSR(-100)} style={{background:'var(--red)'}}>−100 SR</button>
        </div>
      </div>
    </div>
  )
}
