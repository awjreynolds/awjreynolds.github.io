// A seeded, stippled sphere with tilted orbital paths. All coordinates are local.
(() => {
  const sky = document.querySelector('#sky')
  if (!sky) return
  let seed = 37
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const tau = 2 * Math.PI, cos = Math.cos, sin = Math.sin
  const c = sky.getContext('2d')
  const scale = Math.min(2, window.devicePixelRatio || 1)
  sky.width = 880 * scale
  sky.height = 680 * scale
  c.scale(scale,scale)
  c.translate(445,336)
  function dot(x,y,r,fill) {
    c.beginPath()
    c.arc(x,y,r,0,tau)
    c.fillStyle = fill
    c.fill()
  }
  function glow(x,y,r,color) {
    let g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color)
    g.addColorStop(1,'rgba(97,56,215,0)')
    dot(x,y,r,g)
  }
  function star(x,y,r) {
    glow(x,y,r*3,'#b493ff77')
    c.beginPath()
    c.moveTo(x,y-r)
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2
      c.quadraticCurveTo(x,y,x+r*cos(a),y+r*sin(a))
    }
    c.fillStyle='#f6f1ff'
    c.fill()
    dot(x,y,r/5,'#fff')
  }
  glow(0,0,360,'#6736f073')
  glow(-55,-45,240,'#996dff65')
  for(let i=0;i<1050;i++) {
    const x=rand()*880-445,y=rand()*680-336
    dot(x,y,.22+rand()**5*1.1,'rgba(212,199,255,'+(.12+rand()*.66)+')')
  }
  const orb=(a,b,angle,start,end,stroke,dash=[])=>{
    c.beginPath()
    c.ellipse(0,0,a,b,angle,start,end)
    c.lineWidth=.85
    c.strokeStyle=stroke
    c.setLineDash(dash)
    c.stroke()
    c.setLineDash([])
  }
  orb(264,264,0,0,tau,'#b69bff48',[2,6])
  orb(229,229,0,0,tau,'#b69bff24')
  orb(371,104,-.39,Math.PI,tau,'#b6a5ff96')
  orb(342,85,-.39,Math.PI,tau,'#c9baff50')
  orb(282,135,.89,0,tau,'#c5b8ff52',[4,5])
  const R=187
  const grad=c.createRadialGradient(-126,-133,0,6,11,220)
  grad.addColorStop(0,'#f4edff')
  grad.addColorStop(.23,'#c5acff')
  grad.addColorStop(.5,'#9572f6')
  grad.addColorStop(.76,'#5132ae')
  grad.addColorStop(1,'#1b113f')
  dot(0,0,R,grad)
  // Fractal value noise gives the lit surface an uneven, lunar grain.
  const grid=Float32Array.from({length:65536},()=>rand())
  const v=(x,y)=>grid[(x&255)+256*(y&255)]
  function noise(x,y) {
    let a=Math.floor(x), b=Math.floor(y), u=x-a,w=y-b
    u*=u*(3-2*u)
    w*=w*(3-2*w)
    return (v(a,b)*(1-u)+v(a+1,b)*u)*(1-w)+(v(a,b+1)*(1-u)+v(a+1,b+1)*u)*w
  }
  const r=R*scale|0
  const pixels=c.getImageData(445*scale-r,336*scale-r,r*2,r*2)
  let p=pixels.data
  for(let j=0;j<2*r;j++)for(let i=0;i<2*r;i++){
    const x=(i-r)/r,y=(j-r)/r,d=x*x+y*y
    if(d>=1)continue
    const z=Math.sqrt(1-d), a=x*3+z+9,b=y*3-z+2
    let n=0
    for(let f=1;f<=64;f*=2)n+=(noise(a*f,b*f)-.5)/Math.pow(f,.43)
    const light= -.60*x-.69*y+.36*z
    const shade=Math.max(0,Math.min(1,.48+light*.88+n*.44))
    const grit=(rand()-.50)*(.12+.37*shade)
    const ink=Math.min(1,Math.max(0,shade+grit-.07+.075*n))
    const rim=Math.pow(1-z,4)*(.5+.4*light)
    const k=4*(j*r*2+i)
    p[k]=15+ink**1.65*210+rim*92
    p[k+1]=10+ink**2*202+rim*82
    p[k+2]=39+ink*216+rim*174
  }
  c.putImageData(pixels,445*scale-r,336*scale-r)
  orb(R,R,0,0,tau,'#d4baff88')
  orb(371,104,-.39,0,Math.PI,'#e0d5ffca')
  orb(342,85,-.39,0,Math.PI,'#d6caff82')
  orb(386,117,-.39,.12,3.01,'#b599ff6e',[2,5])
  function satellite(t,r) {
    const x=371*cos(t)*cos(-.39)-104*sin(t)*sin(-.39)
    const y=371*cos(t)*sin(-.39)+104*sin(t)*cos(-.39)
    glow(x,y,25,'#ab8bff99')
    dot(x,y,r,'#dbceff')
    dot(x-r*.26,y-r*.3,r*.5,'#fff')
  }
  satellite(2.56,6)
  satellite(.9,4)
  satellite(4.28,4)
  for(const pt of [[-241,-112,8],[233,-160,12],[75,234,8],[-300,56,5],[294,84,5],[-68,-242,6],[-149,191,4]])star(...pt)
})()
