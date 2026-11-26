import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const planets = [
 {name:'Mercury',symbol:'☿',type:'TERRESTRIAL PLANET',color:0x9c9690,size:.55,orbit:8,speed:.90,diameter:'4,879 km',day:'58.6 Earth days',year:'88 Earth days',moons:'0',distance:'57.9 million km',desc:'The smallest planet and the closest to the Sun. Mercury has a heavily cratered surface and experiences extreme temperature changes.'},
 {name:'Venus',symbol:'♀',type:'TERRESTRIAL PLANET',color:0xd9a66f,size:.82,orbit:11,speed:.66,diameter:'12,104 km',day:'243 Earth days',year:'225 Earth days',moons:'0',distance:'108.2 million km',desc:'Venus is wrapped in thick clouds and has an intense greenhouse effect, making it the hottest planet in our solar system.'},
 {name:'Earth',symbol:'♁',type:'TERRESTRIAL PLANET',color:0x398bd5,size:.88,orbit:14,speed:.52,diameter:'12,742 km',day:'23 h 56 min',year:'365.25 days',moons:'1',distance:'149.6 million km',desc:'Our home planet is the only world currently known to support life. Its liquid-water oceans and protective atmosphere make it special.'},
 {name:'Mars',symbol:'♂',type:'TERRESTRIAL PLANET',color:0xc96f4c,size:.68,orbit:17,speed:.40,diameter:'6,779 km',day:'24 h 37 min',year:'687 Earth days',moons:'2',distance:'227.9 million km',desc:'Known as the Red Planet, Mars has giant volcanoes, deep valleys, polar ice caps and signs of ancient flowing water.'},
 {name:'Jupiter',symbol:'♃',type:'GAS GIANT',color:0xc99a72,size:2.25,orbit:23,speed:.22,diameter:'139,820 km',day:'9 h 56 min',year:'11.86 Earth years',moons:'95 known',distance:'778.6 million km',desc:'The largest planet, Jupiter is a gas giant famous for its Great Red Spot, a huge storm that has been observed for centuries.'},
 {name:'Saturn',symbol:'♄',type:'GAS GIANT',color:0xd9c18d,size:1.9,orbit:30,speed:.16,diameter:'116,460 km',day:'10 h 42 min',year:'29.45 Earth years',moons:'146 known',distance:'1.43 billion km',desc:'Saturn is famous for its spectacular rings, made mostly of countless pieces of ice and rock orbiting the planet.'},
 {name:'Uranus',symbol:'♅',type:'ICE GIANT',color:0x83cbd2,size:1.35,orbit:37,speed:.11,diameter:'50,724 km',day:'17 h 14 min',year:'84 Earth years',moons:'28 known',distance:'2.87 billion km',desc:'An ice giant with a blue-green atmosphere. Uranus rotates on its side, giving it some of the most unusual seasons in the solar system.'},
 {name:'Neptune',symbol:'♆',type:'ICE GIANT',color:0x416de0,size:1.3,orbit:43,speed:.085,diameter:'49,244 km',day:'16 h 6 min',year:'164.8 Earth years',moons:'16 known',distance:'4.50 billion km',desc:'The most distant recognised planet from the Sun. Neptune is a cold, dark world with powerful winds and a deep blue appearance.'}
];

const container = document.getElementById('solarScene');
const loading = document.querySelector('.loading');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070b19);
scene.fog = new THREE.FogExp2(0x070b19, 0.0017);
const camera = new THREE.PerspectiveCamera(48, container.clientWidth/container.clientHeight, .1, 500);
camera.position.set(0, 58, 78);
const renderer = new THREE.WebGLRenderer({antialias:true, alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(container.clientWidth,container.clientHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.prepend(renderer.domElement);
const controls = new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true; controls.dampingFactor=.045; controls.minDistance=24; controls.maxDistance=125;
controls.maxPolarAngle=Math.PI*.48; controls.target.set(0,0,0);

scene.add(new THREE.AmbientLight(0x8290bd,.7));
const sunLight=new THREE.PointLight(0xffd49a,260,180,1.5); scene.add(sunLight);
const sun=new THREE.Mesh(new THREE.SphereGeometry(3.2,48,48),new THREE.MeshBasicMaterial({color:0xffbd59}));
scene.add(sun);
const glow=new THREE.Mesh(new THREE.SphereGeometry(4.2,32,32),new THREE.MeshBasicMaterial({color:0xff9b36,transparent:true,opacity:.12,side:THREE.BackSide}));
sun.add(glow);
const sunHalo=new THREE.Sprite(new THREE.SpriteMaterial({map:createGlowTexture(),color:0xffa84b,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.6}));
sunHalo.scale.set(18,18,1); sun.add(sunHalo);

function createGlowTexture(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,190,90,.65)');g.addColorStop(.25,'rgba(255,135,45,.22)');g.addColorStop(1,'rgba(255,120,30,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);return t;}
function makeStars(){const count=2200, pos=new Float32Array(count*3);for(let i=0;i<count;i++){const r=95+Math.random()*100,theta=Math.random()*Math.PI*2,phi=Math.acos(2*Math.random()-1);pos[i*3]=r*Math.sin(phi)*Math.cos(theta);pos[i*3+1]=r*Math.cos(phi);pos[i*3+2]=r*Math.sin(phi)*Math.sin(theta);}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));scene.add(new THREE.Points(geo,new THREE.PointsMaterial({color:0xcbd7ff,size:.45,transparent:true,opacity:.8,sizeAttenuation:true})));}
makeStars();

const planetMeshes=[];
const orbitLines=[];
const planetGroup=new THREE.Group();scene.add(planetGroup);
planets.forEach((p,i)=>{
 const orbitGeo=new THREE.BufferGeometry();const pts=[];for(let j=0;j<=180;j++){const a=j/180*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(a)*p.orbit,0,Math.sin(a)*p.orbit));}
 orbitGeo.setFromPoints(pts);const orbitLine=new THREE.Line(orbitGeo,new THREE.LineBasicMaterial({color:0x69779f,transparent:true,opacity:.28}));planetGroup.add(orbitLine);orbitLines.push(orbitLine);
 const material=new THREE.MeshStandardMaterial({color:p.color,roughness:.92,metalness:.02});
 const mesh=new THREE.Mesh(new THREE.SphereGeometry(p.size,36,36),material);mesh.userData.index=i;planetGroup.add(mesh);
 const pivot=new THREE.Group();planetGroup.add(pivot);pivot.add(mesh);mesh.position.set(p.orbit,0,0);mesh.userData.pivot=pivot;
 if(p.name==='Saturn'){const ring=new THREE.Mesh(new THREE.RingGeometry(2.25,3.55,64),new THREE.MeshBasicMaterial({color:0xcdbb99,side:THREE.DoubleSide,transparent:true,opacity:.68}));ring.rotation.x=-Math.PI/2.25;mesh.add(ring);}
 if(p.name==='Jupiter'){const spot=new THREE.Mesh(new THREE.CircleGeometry(.28,24),new THREE.MeshBasicMaterial({color:0xa95339}));spot.position.set(.35,.28,.78);mesh.add(spot);}
 planetMeshes.push(mesh);
});
const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();
let selected=-1, paused=false, showOrbits=true, speed=1, soundOn=false;
function selectPlanet(index){selected=index;const p=planets[index];document.getElementById('planetName').textContent=p.name;document.getElementById('planetSymbol').textContent=p.symbol;document.getElementById('planetType').textContent=p.type;document.getElementById('planetDescription').textContent=p.desc;document.getElementById('diameter').textContent=p.diameter;document.getElementById('dayLength').textContent=p.day;document.getElementById('orbitPeriod').textContent=p.year;document.getElementById('moonCount').textContent=p.moons;document.getElementById('distance').textContent=p.distance;document.querySelector('.planet-number').textContent=`SOLAR SYSTEM / 0${index+1}`;document.querySelectorAll('.planet-btn').forEach((b,i)=>b.classList.toggle('selected',i===index));}
const buttons=document.getElementById('planetButtons');
planets.forEach((p,i)=>{const b=document.createElement('button');b.className='planet-btn';b.textContent=p.name;b.addEventListener('click',()=>selectPlanet(i));buttons.appendChild(b);});
function onPointer(event){const rect=renderer.domElement.getBoundingClientRect();pointer.x=((event.clientX-rect.left)/rect.width)*2-1;pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(planetMeshes);if(hits.length)selectPlanet(hits[0].object.userData.index);}
renderer.domElement.addEventListener('pointerdown',onPointer);
document.getElementById('orbitToggle').addEventListener('click',e=>{showOrbits=!showOrbits;orbitLines.forEach(o=>o.visible=showOrbits);e.currentTarget.classList.toggle('active',showOrbits);});
document.getElementById('pauseToggle').addEventListener('click',e=>{paused=!paused;e.currentTarget.textContent=paused?'▶ Resume':'Ⅱ Pause';});
document.getElementById('resetView').addEventListener('click',()=>{camera.position.set(0,58,78);controls.target.set(0,0,0);controls.update();});
document.getElementById('speedRange').addEventListener('input',e=>{speed=Number(e.target.value);document.getElementById('speedValue').textContent=speed.toFixed(1)+'×';});
document.getElementById('soundToggle').addEventListener('click',e=>{soundOn=!soundOn;e.currentTarget.style.color=soundOn?'#9d8cff':'#c7c9ff';e.currentTarget.title=soundOn?'Sound effects enabled (visual demo)':'Sound effects';});
let clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const delta=Math.min(clock.getDelta(),.05);if(!paused){sun.rotation.y+=delta*.08;planetMeshes.forEach((m,i)=>{const p=planets[i];m.userData.pivot.rotation.y+=delta*p.speed*speed*.22;m.rotation.y+=delta*.25;});}controls.update();renderer.render(scene,camera);}
animate();
function resize(){const w=container.clientWidth,h=container.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);}
window.addEventListener('resize',resize);
loading.style.display='none';
selectPlanet(2);

window.addEventListener('error', (event) => {
  const loader = document.querySelector('.loading');
  if (loader) {
    loader.style.display = 'flex';
    loader.innerHTML = '<div style="max-width:420px;padding:20px;text-align:center;color:#ffb7b7">Could not load the 3D scene.<br><br>Please run this project using VS Code Live Server and check your internet connection.<br><small style="color:#aab4ce">Open browser DevTools (F12) → Console for the exact error.</small></div>';
  }
});
