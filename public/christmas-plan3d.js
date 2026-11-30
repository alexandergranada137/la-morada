import * as THREE from './vendor/three/three.module.js';
import {heightAt} from './terrain3d.js';
import {parkCenterAt} from './amenities3d.js';

// Seasonal scenery is separate from cadastral geometry and raycast targets.
export function createChristmasPlan(scene,{terrain,park,lots,mobile=false}){
  if(!park?.length)return null;
  const root=new THREE.Group();root.name='christmas-plan-decoration';scene.add(root);
  const point=parkCenterAt(park,484)||park[0];
  const tree=new THREE.Group();tree.name='large-christmas-tree';
  tree.position.set(point[0]-500,heightAt(terrain,...point)+1,point[1]-380);root.add(tree);
  const green=new THREE.MeshStandardMaterial({color:'#195b3c',roughness:.85});
  const darkGreen=new THREE.MeshStandardMaterial({color:'#10422f',roughness:.9});
  const gold=new THREE.MeshStandardMaterial({color:'#e9bc55',metalness:.65,roughness:.27});
  const purple=new THREE.MeshStandardMaterial({color:'#9b27c5',metalness:.35,roughness:.25});
  const white=new THREE.MeshStandardMaterial({color:'#fffdf6',roughness:1});
  const trunk=new THREE.MeshStandardMaterial({color:'#704426',roughness:1});
  function mesh(geo,mat,x,y,z){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);tree.add(m);return m;}
  mesh(new THREE.CylinderGeometry(1.3,1.8,9,12),trunk,0,4.5,0);
  for(let i=0;i<8;i++){
    const r=11.5-i*1.3,h=16-i*.65,y=12+i*7;
    mesh(new THREE.ConeGeometry(r,h,24),i%2?green:darkGreen,0,y,0);
    // Snow rests on each tier, leaving the evergreen silhouette visible.
    mesh(new THREE.ConeGeometry(r*.59,h*.6,24),white,0,y+h*.21,0);
  }
  const sphere=new THREE.SphereGeometry(.85,10,8),dummy=new THREE.Object3D();
  const baubles=new THREE.InstancedMesh(sphere,purple,52);
  const lights=new THREE.InstancedMesh(new THREE.SphereGeometry(.42,6,5),new THREE.MeshBasicMaterial({color:'#ffe7a0'}),140);
  for(let i=0;i<52;i++){const y=9+(i/51)*53,r=12*(1-(y-7)/65),a=i*2.4;dummy.position.set(Math.cos(a)*r,y,Math.sin(a)*r);dummy.updateMatrix();baubles.setMatrixAt(i,dummy.matrix);}
  for(let i=0;i<140;i++){const y=8+(i/139)*55,r=12.2*(1-(y-7)/65),a=i*.32;dummy.position.set(Math.cos(a)*r,y,Math.sin(a)*r);dummy.updateMatrix();lights.setMatrixAt(i,dummy.matrix);}
  tree.add(baubles,lights);
  const starShape=new THREE.Shape();
  for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?1.6:3.7;i?starShape.lineTo(Math.cos(a)*r,Math.sin(a)*r):starShape.moveTo(Math.cos(a)*r,Math.sin(a)*r);}
  starShape.closePath();
  const star=mesh(new THREE.ExtrudeGeometry(starShape,{depth:.8,bevelEnabled:true,bevelSize:.2,bevelThickness:.2,bevelSegments:1}),gold,0,72,0);
  star.rotation.y=.4;
  // A second star face keeps the topper legible while orbiting the map.
  const second=star.clone();second.rotation.y+=Math.PI/2;tree.add(second);
  const giftGeo=new THREE.BoxGeometry(3.5,3,3.5);
  for(let i=0;i<6;i++){const a=i*Math.PI/3;mesh(giftGeo,i%2?purple:gold,Math.cos(a)*6,1.5,Math.sin(a)*6);}

  const points=lots.flatMap(l=>l.polygon||[]),xs=points.map(p=>p[0]),zs=points.map(p=>p[1]);
  const minX=points.length?Math.min(...xs)-30:200,maxX=points.length?Math.max(...xs)+30:800;
  const minZ=points.length?Math.min(...zs)-30:200,maxZ=points.length?Math.max(...zs)+30:700;
  const count=mobile?720:1450,positions=new Float32Array(count*3),seeds=new Float32Array(count);
  for(let i=0;i<count;i++){
    const x=minX+((i*.61803398875)%1)*(maxX-minX),z=minZ+((i*.754877666)%1)*(maxZ-minZ);
    positions.set([x-500,heightAt(terrain,x,z)+2,z-380],i*3);seeds[i]=(i*.414213562)%1;
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));geometry.setAttribute('seed',new THREE.BufferAttribute(seeds,1));
  const material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{elapsed:{value:0},pointSize:{value:mobile?5:4}},
    vertexShader:`attribute float seed;uniform float elapsed;uniform float pointSize;varying float alpha;
      void main(){vec3 p=position;float fall=mod(seed*180.0+elapsed*(8.0+seed*5.0),180.0);p.y+=180.0-fall;p.x+=sin(elapsed*.45+seed*30.0)*3.0;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);gl_PointSize=pointSize+seed*2.0;alpha=.65+seed*.3;}`,
    fragmentShader:`varying float alpha;void main(){float d=length(gl_PointCoord-vec2(.5));if(d>.5)discard;float a=(1.0-smoothstep(.32,.5,d))*alpha;gl_FragColor=vec4(mix(vec3(.66,.73,.80),vec3(1.0),1.0-smoothstep(.22,.49,d)),a);}`});
  const snow=new THREE.Points(geometry,material);snow.name='christmas-visible-snowfall';snow.frustumCulled=false;root.add(snow);
  let elapsed=0,frame=0,paused=false;
  return {root,tree,target:tree.position.clone().add(new THREE.Vector3(0,25,0)),
    setPaused(value){paused=value;},
    tick(dt,reduced=false){if(paused||reduced)return false;elapsed+=dt;frame+=dt;if(frame<1/30)return false;frame=0;material.uniforms.elapsed.value=elapsed;return true;},
    dispose(){scene.remove(root);const geos=new Set(),mats=new Set();root.traverse(n=>{if(n.geometry)geos.add(n.geometry);if(n.material)mats.add(n.material);if(n.isInstancedMesh)n.dispose();});geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());}
  };
}
