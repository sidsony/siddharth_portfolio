import { useEffect, useRef, useState } from 'react'

// Render the landscape once per size, on a low-resolution pixel grid.
function paint(canvas) {
  const ctx = canvas.getContext('2d')
  const w = canvas.width = Math.round(canvas.clientWidth / 2)
  const h = canvas.height = Math.round(canvas.clientHeight / 2)
  if (!w || !h) return
  let seed = 413
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const box = (x, y, width, height, color) => {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), Math.ceil(width), Math.ceil(height))
  }
  const mobile = w < 380
  const cx = Math.round(w * (mobile ? .68 : .755))
  const horizon = Math.round(h * .84)
  const r = Math.round(Math.min(w * (mobile ? .16 : .108), h * .204))
  const cy = mobile ? horizon - r * .85 : h * .48
  const sky = ctx.createLinearGradient(0, 0, 0, horizon)
  ;['#09091c','#111039','#301a68','#8444b0','#ff92ac'].forEach((color,i) => sky.addColorStop(i/4,color))
  box(0,0,w,h,sky)
  const light = ctx.createRadialGradient(cx,cy,r*.4,cx,cy,r*2.3)
  light.addColorStop(0,'#ff79bfaa')
  light.addColorStop(1,'#fa4dac00')
  box(0,0,w,h,light)
  for(let i=0;i<w*h/300;i++) {
    const x=random()*w, y=random()*h*.76
    const color = ['#ffffff66','#c8baff99','#fff','#ffa5df'][i%4]
    box(x,y,1,1,color)
    if(i%31===0) {
      box(x-2,y,5,1,color)
      box(x,y-2,1,5,color)
    }
  }
  // A striped sunset reflected in the water.
  const sun = ctx.createLinearGradient(0,cy-r,0,cy+r)
  sun.addColorStop(0,'#fff2be')
  sun.addColorStop(.44,'#ff9b92')
  sun.addColorStop(1,'#fe43ae')
  for(let y=-r;y<=r;y++){
    const half=Math.sqrt(r*r-y*y)
    if(y>0 && y%Math.max(4,Math.round(r/9))<y/r*4) continue
    box(cx-half,cy+y,2*half,1,sun)
  }
  for(let i=0;i<48;i++){
    const x=random()*w, y=cy+r*(.25+random()*1.4)
    for(let j=0;j<5;j++) box(x+random()*32,y+random()*4,random()*43,1,'#ffadd52e')
  }
  const slopes = [
    ['#8743ac','#c966bc',.15],
    ['#532a93','#9650b6',.12],
    ['#2c1a65','#623299',.09],
    ['#17123e','#42206f',.065],
  ]
  slopes.forEach(([dark,edge,scale],i)=>{
    let noise=0
    for(let x=0;x<w;x++){
      noise=noise*.89+random()*3-1.5
      const peak=Math.abs(Math.sin(x*.024+i*2))*.6 + Math.abs(Math.cos(x*.054+i))*.23
      const height=h*scale*(1+peak)*Math.min(1.7,.24+Math.abs(x-cx)/r*.78)
      const y=horizon-height+noise
      box(x,y,1,horizon-y+2,dark)
      if(Math.sin(x*.048+i*4)*(x-cx)>0) box(x,y,1,1+random()*4,edge)
    }
  })
  const lake=ctx.createLinearGradient(0,horizon,0,h)
  lake.addColorStop(0,'#a359bc')
  lake.addColorStop(1,'#100e30')
  box(0,horizon,w,h-horizon,lake)
  for(let i=0;i<w*2;i++){
    const y=random()*(h-horizon)
    box(random()*w,horizon+y,random()*22,1,'#120d4755')
    box(cx+(random()-.5)*(r+y)*random()-.1*r,horizon+y,random()*r*.32,1,'#ffb1bf45')
  }
  for(let x=0;x<w;x++){
    const d=Math.min(1,Math.abs(x-cx)/(w*.24))
    const y=h-(h-horizon)*d*(.9+.12*Math.sin(x*.041)+.06*Math.cos(x*.105))
    box(x,y,1,h-y+1,'#09091d')
    if(random()<.22 && d>.42){
      const size=(5+random()**3*43)*d
      for(let j=0;j<size;j++){
        const b=Math.floor((j%7+j)*.12)
        box(x-b,y-size+j,2*b+1,1,'#09091d')
      }
    }
  }
}

function PixelBoy() {
  return (
    <div className="passenger">
      <div className="hello">
        <span>Hi, I’m <b>Siddharth</b>. I build Flutter apps </span>
        <span>that turn your ideas into experiences your customers will love.</span>
      </div>
      <svg className="boy" viewBox="0 0 24 28" shapeRendering="crispEdges">
        <path fill="#100e27" d="M6 3h2V1h8v2h3v3h1v6h-2v2h-2v1h2v6h-1v4h1v3h-6v-5h-1v5H5v-3h1v-3H3v-6h2v-2h2v-1H5v-2H4V5h2z"/>
        <path fill="#513456" d="M6 5h2V3h2V2h5v1h2v2h1v2h-3V5h-2v1h-3v1H7v2H6z"/>
        <path fill="#98608c" d="M8 4h3v1H8zm4-1h2v1h-2z"/>
        <path fill="#ffc088" d="M8 8h3V7h3V6h1v2h2v5h-2v1H9v-2H7v-2h1zM4 19h2v2H4z"/>
        <path fill="#2b1734" d="M10 9h1v2h-1zm5 0h1v2h-1zm-3 3h2v1h-2z"/>
        <path fill="#ff8869" d="M8 11h2v1H8zm7 0h2v1h-2z"/>
        <path fill="#7952cf" d="M5 16h2v-2h2v1h6v-1h2v7H7v-3H5z"/>
        <path fill="#c698ff" d="M7 15h2v1h6v-1h1v2H8v2H7z"/>
        <path fill="#72ffdf" d="M11 18h1v2h-1zm3 0h1v2h-1z"/>
        <path fill="#444778" d="M7 22h4v3H7zm6 0h3v3h-3z"/>
        <path fill="#efffff" d="M6 26h4v1H6zm7 0h4v1h-4z"/>
        <g className="hand">
          <path fill="#110e28" d="M16 15h2v-5h5v6h-2v2h-5z"/>
          <path fill="#ffc088" d="M19 11h3v3h-3z"/>
          <path fill="#aa80ff" d="M16 15h4v2h-4z"/>
        </g>
      </svg>
    </div>
  )
}

export default function Sky() {
  const canvas = useRef(null)
  const [flight,setFlight] = useState(0)
  useEffect(()=>{
    const observer = new ResizeObserver(()=>paint(canvas.current))
    observer.observe(canvas.current)
    return ()=>observer.disconnect()
  },[])
  return <>
    <div className="sky" aria-hidden="true">
      <canvas ref={canvas} />
      <div className="landing" key={flight}>
        <div className="pad" />
        <div className="beam" />
        <PixelBoy />
        <div className="ship">
        <svg viewBox="0 0 48 24" shapeRendering="crispEdges">
          <path fill="#0b0825" d="M14 10V6h2V4h3V2h10v2h3v2h2v4h5v2h4v2h3v2h2v3h-5v2h-7v2H12v-2H5v-2H0v-3h2v-2h3v-2h4v-2z"/>
          <path fill="#73fff0" d="M16 11V6h2V5h2V4h8v1h2v1h2v5z"/>
          <path fill="#209bbc" d="M16 11V8h2v2h12V6h2v5z"/>
          <path fill="white" d="M19 6h3v1h-2v2h-1z"/>
          <path fill="#241344" d="M21 12V8h1V7h4v1h1v4z"/>
          <path fill="#99ff8a" d="M22 9h1v1h-1zm3 0h1v1h-1z"/>
          <path fill="#d9caff" d="M4 16v-2h3v-1h4v-1h26v1h4v1h3v2z"/>
          <path fill="#8453d6" d="M4 16h40v2h-5v1H9v-1H4z"/>
          <path fill="#fea5e7" d="M12 20h24v1H12z"/>
          {[7,15,23,31,39].map(x=><rect key={x} x={x} y="15" width="3" height="2" fill="#92fff5"/>)}
        </svg>
        </div>
      </div>
    </div>
    <button className="replay" onClick={()=>setFlight(flight+1)} aria-label="Replay spaceship flyby">↻ Replay flyby</button>
  </>
}
