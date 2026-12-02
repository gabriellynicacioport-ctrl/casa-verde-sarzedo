{
const menu={
'Bowls':[['Bowl Proteico de Frango','Frango grelhado, ovo, abóbora, brócolis, tomate-cereja e quinoa.','34,90','bowl-frango'],['Bowl da Roça','Carne em cubos, arroz de couve-flor, ovo frito, couve e chips de mandioquinha.','29,90','post-bowl-carne'],['Bowl Tropical','Frango desfiado, manga, abacaxi, cenoura, tomate-cereja e castanhas.','31,90','post-bowl-tropical'],['Salada da Horta','Alface, cenoura, manga, tomate-cereja, castanha-de-caju e molho da casa.','24,90','post-saladas']],
'Pratos fit':[['Strogonoff Fit','Frango em molho de iogurte, arroz, batata palha e salada.','32,90','strogonoff'],['Escondidinho de Batata-doce','Carne desfiada coberta com purê de batata-doce gratinado.','33,90',''],['Tilápia com Legumes','Filé grelhado, arroz integral e legumes no vapor.','38,90',''],['Frango ao Pesto','Peito de frango, pesto de manjericão, purê de abóbora e salada.','34,90','']],
'Lanches':[['Wrap de Frango','Frango desfiado, cream cheese, cenoura e alface no pão folha.','22,90',''],['Crepioca de Queijo','Ovo, tapioca e queijo minas, com tomate e orégano.','16,90',''],['Pão de Queijo de Tapioca','Porção com seis unidades, sem glúten.','12,90',''],['Tostex Integral','Pão integral, peito de peru, queijo branco e tomate.','18,90','']],
'Bebidas':[['Supercoffee Gelado','Café funcional batido com leite vegetal e gelo.','14,90','cafe'],['Suco Verde','Couve, limão, gengibre, maçã e hortelã.','12,90',''],['Smoothie de Morango','Morango, banana, iogurte natural e mel.','15,90',''],['Kombucha','Fermentada artesanal, sabor do dia.','13,90','']]};
const shop=[['Supercoffee 220 g','Caffeine Army, vários sabores.','109,90','supercoffee'],['Bold Crunch (caixa)','Barra de proteína com 15 g de proteína. Caixa com 12 un.','129,90','bold'],['Creatina 300 g','Monohidratada pura.','89,90',''],['Pasta de Amendoim 1 kg','Integral, sem açúcar.','39,90',''],['Sorvete Proteico','Pote de 120 ml, sabor do dia.','14,90','']];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tabs=document.getElementById('tabs'),items=document.getElementById('items');
const cats=Object.keys(menu);
function show(cat){
  tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.c===cat));
  items.innerHTML=menu[cat].map(([n,d,p,img])=>`<article class="item">${img?`<img class="thumb" loading="lazy" src="img/${img}.jpg" alt="${esc(n)}">`:`<div class="thumb" aria-hidden="true">${esc(n[0])}</div>`}<div class="t"><h3>${esc(n)}</h3><p>${esc(d)}</p></div><span class="price">R$ ${p}</span></article>`).join('');
}
tabs.innerHTML=cats.map(c=>`<button type="button" role="tab" data-c="${esc(c)}">${esc(c)}</button>`).join('');
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.c)});
show(cats[0]);
const jar='<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="25" y="22" width="50" height="12" rx="4" fill="#10241A"/><rect x="20" y="34" width="60" height="54" rx="12" fill="#10241A"/><rect x="30" y="50" width="40" height="22" rx="4" fill="#FF7A3D"/></svg>';
const prods=document.getElementById('prods');
prods.innerHTML=shop.map(([n,d,p,img])=>`<article class="prod">${img?`<img class="pimg" loading="lazy" src="img/${img}.jpg" alt="${esc(n)}">`:`<div class="pimg ph">${jar}</div>`}<div class="pb"><h3>${esc(n)}</h3><p>${esc(d)}</p><span class="price">R$ ${p}</span></div></article>`).join('');
const step=()=>prods.querySelector('.prod').offsetWidth+16;
document.getElementById('prev').onclick=()=>prods.scrollBy({left:-step(),behavior:'smooth'});
document.getElementById('next').onclick=()=>prods.scrollBy({left:step(),behavior:'smooth'});

const header=document.getElementById('top');
const onScroll=()=>header.classList.toggle('solid',scrollY>30);
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* topo 3D */
const root=document.documentElement,hero=document.getElementById('inicio');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let unlocked=false,skipAll=false;
function unlock(){if(unlocked)return;unlocked=true;root.classList.remove('locked');hero.classList.remove('intro');}
document.getElementById('skip').onclick=()=>{skipAll=true;unlock();hero.classList.add('ready');};
document.getElementById('cue').onclick=()=>document.getElementById('destaques').scrollIntoView();
if(!window.THREE){document.getElementById('stage').classList.add('no3d');unlock();}
if(window.THREE){
  unlock();
  const T=THREE,canvas=document.getElementById('c3d'),stage=document.getElementById('stage');
  const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene();
  const cam=new T.PerspectiveCamera(34,1,0.1,100);cam.position.set(0,6.4,11.8);const LOOK=2.0;cam.lookAt(0,LOOK,0);
  scene.add(new T.HemisphereLight(0xffffff,0x6f8f4a,0.75));
  const sun=new T.DirectionalLight(0xfff3dd,1.0);sun.position.set(4,9,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=6;
  Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5});scene.add(sun);
  const fill=new T.DirectionalLight(0xC6F432,0.35);fill.position.set(-5,3,-2);scene.add(fill);
  const ground=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:0.18}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
  const world=new T.Group();scene.add(world);
  const pts=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI/2;pts.push(new T.Vector2(0.9+Math.sin(a)*2.0,1.55-Math.cos(a)*1.45));}
  pts.unshift(new T.Vector2(0,0.1));pts.unshift(new T.Vector2(0,0.1));
  const bowlGeo=new T.LatheGeometry(pts,72);
  const bowl=new T.Mesh(bowlGeo,new T.MeshStandardMaterial({color:0x10241A,roughness:0.42,metalness:0.05,side:T.DoubleSide}));
  bowl.castShadow=true;bowl.receiveShadow=true;world.add(bowl);
  const rim=new T.Mesh(new T.TorusGeometry(2.9,0.07,16,96),new T.MeshStandardMaterial({color:0xC6F432,roughness:0.35}));rim.rotation.x=Math.PI/2;rim.position.y=1.55;world.add(rim);
  const foot=new T.Mesh(new T.CylinderGeometry(1.0,1.05,0.14,48),new T.MeshStandardMaterial({color:0x0b1a12,roughness:0.6}));foot.position.y=0.07;foot.castShadow=true;world.add(foot);
  const base=new T.Mesh(new T.CylinderGeometry(2.45,1.2,0.5,64),new T.MeshStandardMaterial({color:0x8C7A4E,roughness:1}));base.position.y=0.95;world.add(base);
  const mat=(c,ro=0.55)=>new T.MeshStandardMaterial({color:c,roughness:ro});
  const make={
    tomate(){const g=new T.Group();const s=new T.Mesh(new T.SphereGeometry(0.28,24,18),mat(0xE2382F,0.28));s.scale.y=0.9;g.add(s);const st=new T.Mesh(new T.ConeGeometry(0.1,0.08,5),mat(0x2E7D32));st.position.y=0.26;g.add(st);return g;},
    ovo(){const g=new T.Group();const w=new T.Mesh(new T.SphereGeometry(0.42,24,16,0,Math.PI*2,0,Math.PI/2),mat(0xFFFDF5,0.4));w.scale.set(1,0.55,0.72);g.add(w);const y=new T.Mesh(new T.SphereGeometry(0.2,20,14),mat(0xF5B82E,0.35));y.scale.y=0.5;y.position.y=0.02;g.add(y);return g;},
    abobora(){const g=new T.Group();g.add(new T.Mesh(new T.BoxGeometry(0.42,0.42,0.42),mat(0xF08A24,0.5)));return g;},
    brocolis(){const g=new T.Group();const st=new T.Mesh(new T.CylinderGeometry(0.08,0.11,0.35,10),mat(0x7FB35A));st.position.y=-0.12;g.add(st);
      for(let i=0;i<7;i++){const b=new T.Mesh(new T.SphereGeometry(0.15,12,10),mat(0x2F7D32,0.8));const a=i/7*Math.PI*2;b.position.set(Math.cos(a)*0.15,0.12+((i%2)*0.05),Math.sin(a)*0.15);g.add(b);}
      const t=new T.Mesh(new T.SphereGeometry(0.16,12,10),mat(0x2F7D32,0.8));t.position.y=0.22;g.add(t);return g;},
    folha(c){const g=new T.Group();const s=new T.Mesh(new T.SphereGeometry(0.6,20,12),mat(c,0.6));s.scale.set(1,0.14,0.62);g.add(s);return g;},
    castanha(){const g=new T.Group();const s=new T.Mesh(new T.SphereGeometry(0.12,12,10),mat(0xE8D2A6,0.6));s.scale.set(1.4,0.55,0.8);g.add(s);return g;}
  };
  const recipe=[];
  for(let i=0;i<15;i++)recipe.push(['folha',i%3?0x6FB43F:0x8E2A4E]);
  ['brocolis','brocolis','brocolis','brocolis','abobora','abobora','abobora','abobora','abobora','abobora','tomate','tomate','tomate','tomate','tomate','tomate','tomate','ovo','ovo','castanha','castanha','castanha','castanha','castanha','castanha'].forEach(k=>recipe.push([k]));
  const pieces=[];const G=-12;
  recipe.forEach(([k,c],i)=>{
    const o=make[k](c);o.traverse(m=>{if(m.isMesh){m.castShadow=true;}});
    const ang=Math.random()*Math.PI*2,rad=Math.sqrt(Math.random())*(k==='folha'?2.15:1.95);
    const layer=k==='folha'?0:k==='castanha'?0.42:0.25;
    const ty=1.22+layer+(2.1-rad)*0.1+Math.random()*0.08;
    const tx=Math.cos(ang)*rad,tz=Math.sin(ang)*rad;
    const ha=Math.random()*Math.PI*2,hr=0.6+Math.random()*2.4;
    const final=new T.Euler(k==='folha'?(Math.random()-.5)*0.5:Math.random()*0.6,Math.random()*6,k==='folha'?(Math.random()-.5)*0.5:0);
    world.add(o);
    pieces.push({o,k,tx,ty,tz,hx:Math.cos(ha)*hr,hy:4.1+Math.random()*1.6,hz:Math.sin(ha)*hr,ph:Math.random()*6,final,
      order:k==='folha'?i*0.6:15*0.6+i});
  });
  pieces.sort((a,b)=>a.order-b.order).forEach((p,i)=>p.delay=1.5+i*0.075+Math.random()*0.05);
  function reset(){
    for(const p of pieces){p.o.position.set(p.hx,p.hy,p.hz);p.o.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6);p.o.scale.setScalar(0.001);
      p.vy=0;p.done=false;p.bounces=0;p.falling=false;p.spin=new T.Vector3((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5);}
    t=0;settled=false;hero.classList.remove('ready');
  }
  function size(){const w=stage.clientWidth,h=stage.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<0.9?50:38;cam.updateProjectionMatrix();}
  const ro=new ResizeObserver(size);ro.observe(stage);size();
  let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;},{passive:true});
  const clock=new T.Clock();let t=0,settled=false,running=false,speed=1;
  function tick(){
    const dt=Math.min(clock.getDelta(),0.04)*(settled?1:speed);if(running)t+=dt;
    let all=true;
    for(const p of pieces){
      if(p.done)continue;
      if(skipAll){p.o.position.set(p.tx,p.ty,p.tz);p.o.rotation.copy(p.final);p.o.scale.setScalar(1);p.done=true;continue;}
      all=false;
      const grow=Math.min(1,Math.max(0,(t-p.order*0.02)/0.6));p.o.scale.setScalar(Math.max(0.001,1-Math.pow(1-grow,3)));
      if(t<p.delay){p.o.position.y=p.hy+Math.sin(t*2.2+p.ph)*0.12;p.o.rotation.x+=dt*0.8;p.o.rotation.y+=dt*1.1;continue;}
      p.falling=true;
      p.vy+=G*dt;p.o.position.y+=p.vy*dt;
      const k2=Math.min(1,dt*4.5);p.o.position.x+=(p.tx-p.o.position.x)*k2;p.o.position.z+=(p.tz-p.o.position.z)*k2;
      p.o.rotation.x+=p.spin.x*dt;p.o.rotation.y+=p.spin.y*dt;p.o.rotation.z+=p.spin.z*dt;
      if(p.o.position.y<=p.ty){p.o.position.set(p.tx,p.ty,p.tz);p.bounces++;p.vy=-p.vy*0.35;p.spin.multiplyScalar(0.3);
        if(p.bounces>2||Math.abs(p.vy)<0.5){p.done=true;p.o.rotation.x=p.final.x;p.o.rotation.z=p.final.z;}}
      if(p.bounces>0){const k=Math.min(1,dt*8);p.o.rotation.x+=(p.final.x-p.o.rotation.x)*k;p.o.rotation.z+=(p.final.z-p.o.rotation.z)*k;}
    }
    if(all&&!settled&&running){settled=true;setTimeout(unlock,300);hero.classList.add('ready');}
    world.rotation.y+=dt*(settled?0.18:0.1);
    world.rotation.x+=((my*0.12)-world.rotation.x)*0.05;
    cam.position.x+=((mx*1.4)-cam.position.x)*0.05;cam.lookAt(0,LOOK,0);
    r.render(scene,cam);
    requestAnimationFrame(tick);
  }
  reset();
  const hurry=()=>{if(settled)return;speed=4;start();};
  addEventListener('scroll',()=>{if(scrollY>10)hurry();},{passive:true});
  addEventListener('wheel',hurry,{passive:true});
  addEventListener('touchmove',hurry,{passive:true});
  addEventListener('keydown',e=>{if(['ArrowDown','PageDown',' ','End'].includes(e.key))hurry();});
  function start(){if(running)return;running=true;clock.getDelta();}
  const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&document.visibilityState==='visible')setTimeout(start,350);});io.observe(stage);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(start,350);});
  document.getElementById('replay').onclick=()=>{skipAll=false;speed=1;reset();running=true;clock.getDelta();};
  requestAnimationFrame(()=>{hero.classList.remove('intro');tick();});
  setTimeout(start,1500);
}
}
