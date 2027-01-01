import {Chess} from './chess.js';
const F='abcdefgh';
export const PN={p:'pedone',n:'cavallo',b:'alfiere',r:'torre',q:'donna',k:'re'};
export const IMG={set:'torneo'};export const pezzo=(p,set=IMG.set)=>set==='piatti'?`pieces/${p}.svg`:`img/p/${set}-${p}.webp`;
export class Board{
  constructor(el,o={}){Board.cur=this;this.set_=o.set||IMG.set;this.el=el;this.o=o;this.flip=!!o.flip;this.pos={};this.sel=null;this.arrows=[];this.marks={};this.stars=new Set();this.last=null;this.enabled=true;
    el.classList.add('board');el.innerHTML='<div class="sqs"></div><svg class="arr" viewBox="0 0 8 8" aria-hidden="true"></svg><div class="pcs"></div><div class="promo" hidden></div>';
    this.sq=el.children[0];this.svg=el.children[1];this.pcs=el.children[2];this.promo=el.children[3];this.drawSquares();el.classList.toggle('piatti',this.set_==='piatti');el.classList.toggle('torneo',this.set_==='torneo');el.classList.toggle('nocoord',!!o.nocoord);
    el.addEventListener('pointerdown',e=>this.down(e));el.addEventListener('pointermove',e=>this.move(e));el.addEventListener('pointerup',e=>this.up(e));el.addEventListener('pointercancel',()=>this.dropGhost());}
  xy(s){let x=F.indexOf(s[0]),y=8-+s[1];return this.flip?[7-x,7-y]:[x,y]}
  at(e){const r=this.el.getBoundingClientRect();let x=Math.floor((e.clientX-r.left)/r.width*8),y=Math.floor((e.clientY-r.top)/r.height*8);if(x<0||y<0||x>7||y>7)return null;if(this.flip){x=7-x;y=7-y}return F[x]+(8-y)}
  drawSquares(){let h='';for(let y=0;y<8;y++)for(let x=0;x<8;x++){const fx=this.flip?7-x:x,ry=this.flip?y+1:8-y,s=F[fx]+ry;h+=`<div class="sq ${(x+y)%2?'d':'l'}" data-s="${s}">${x==0?`<i class="rk">${ry}</i>`:''}${y==7?`<i class="fl">${F[fx]}</i>`:''}</div>`}this.sq.innerHTML=h}
  setFlip(f){this.flip=f;this.drawSquares();for(const n of [...this.pcs.children])n.remove();const p=this.pos;this.pos={};this.render(p);this.paint()}
  set(fen,{last=null,anim=true}={}){const pos={};let r=8;for(const row of fen.split(' ')[0].split('/')){let f=0;for(const c of row){if(+c)f+=+c;else{pos[F[f]+r]=(c<'a'?'w':'b')+c.toLowerCase();f++}}r--}
    this.fen=fen;this.last=last;this.sel=null;this.render(pos,anim);this.paint()}
  render(pos,anim=true){const old=this.pos,nodes={};for(const n of [...this.pcs.children])nodes[n.dataset.s]=n;
    const free=[];for(const s in nodes)if(pos[s]!==old[s])free.push([s,old[s],nodes[s]]);
    for(const s in pos){if(old[s]===pos[s]&&nodes[s])continue;
      let i=-1,bd=99;free.forEach((f,j)=>{if(f&&f[1]===pos[s]){const d=Math.abs(F.indexOf(f[0][0])-F.indexOf(s[0]))+Math.abs(f[0][1]-s[1]);if(d<bd){bd=d;i=j}}});let n;
      if(i>=0){n=free[i][2];free[i]=null}else{n=document.createElement('div');n.className='pc';n.innerHTML=`<img src="${pezzo(pos[s],this.set_)}" alt="" draggable="false">`;this.pcs.append(n);this.place(n,s)}
      n.classList.toggle('noan',!anim);n.dataset.s=s;this.place(n,s)}
    free.forEach(f=>{if(!f)return;if(anim&&pos[f[0]]&&pos[f[0]]!==f[1]){const[x,y]=this.xy(f[0]),q=document.createElement('div');q.className='polvere';q.style.cssText=`left:${x*12.5}%;top:${y*12.5}%`;this.el.append(q);setTimeout(()=>q.remove(),500)}f[2].remove()});this.pos={...pos}}
  place(n,s){const [x,y]=this.xy(s);n.style.transform=`translate(${x*100}%,${y*100}%)`;n.style.zIndex=y+1}
  setCoord(v){this.el.classList.toggle('nocoord',!v)}
  paint(){const legal=this.sel&&this.o.legal?this.o.legal(this.sel):[];
    for(const q of this.sq.children){const s=q.dataset.s;q.classList.toggle('last',!!this.last&&this.last.includes(s));q.classList.toggle('sel',this.sel===s);q.classList.toggle('dot',legal.includes(s));q.classList.toggle('cap',legal.includes(s)&&!!this.pos[s]);q.classList.toggle('star',this.stars.has(s));q.dataset.m=(this.marks[s]||'')[0]||''}
    const lento=this.lento;this.svg.classList.toggle('lento',!!lento);this.svg.innerHTML=this.arrows.map(([a,b,c],i)=>{const[x1,y1]=this.xy(a),[x2,y2]=this.xy(b),dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,ex=x2+.5-ux*.12,ey=y2+.5-uy*.12,bx=ex-ux*.34,by=ey-uy*.34;return`<g class="a-${c||'g'}"${lento?` style="--i:${Math.min(i,8)}"`:''}><line pathLength="1" x1="${x1+.5+ux*.25}" y1="${y1+.5+uy*.25}" x2="${bx}" y2="${by}"/><polygon points="${ex},${ey} ${bx-uy*.22},${by+ux*.22} ${bx+uy*.22},${by-ux*.22}"/></g>`}).join('')+Object.entries(this.marks).filter(([,m])=>m.length>1).map(([s,m])=>{const[x,y]=this.xy(s);return`<g class="eti e-${m[0]}"><circle cx="${x+.8}" cy="${y+.24}" r=".21"/><text x="${x+.8}" y="${y+.345}">${m.slice(1)}</text></g>`}).join('')}
  /** lento: le frecce si tracciano una dopo l'altra */
  draw(arrows=[],marks={},lento=false){this.arrows=arrows;this.marks=marks;this.lento=lento;this.paint()}
  /** muove un pezzo per far vedere un'idea, senza controllare le regole; 'e1g1+h1f1' muove due pezzi */
  sposta(u){const p={...this.pos},l=[];for(const m of u.split('+')){const a=m.slice(0,2),b=m.slice(2,4);p[b]=m[4]?p[a][0]+m[4]:p[a];delete p[a];l.push(a,b)}this.last=l.slice(0,2);this.render(p);this.paint()}
  mine(s){return this.pos[s]&&(!this.o.color||this.pos[s][0]===this.o.color())}
  down(e){if(!this.enabled||this.busy)return;if(this.drag)this.dropGhost();const s=this.at(e);if(!s)return;e.preventDefault();if(this.o.onTap){this.o.onTap(s);return}
    if(this.sel&&s!==this.sel&&this.o.legal&&this.o.legal(this.sel).includes(s)){this.try(this.sel,s);return}
    if(this.mine(s)){this.was=this.sel===s;this.sel=s;this.drag={s,x:e.clientX,y:e.clientY,n:[...this.pcs.children].find(n=>n.dataset.s===s)};try{this.el.setPointerCapture(e.pointerId)}catch{}this.paint()}else{this.sel=null;this.paint()}}
  move(e){const d=this.drag;if(!d)return;if(!d.on&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return;d.on=true;const r=this.el.getBoundingClientRect(),q=r.width/8;d.n.classList.add('ghost','noan');d.n.style.zIndex=20;d.n.style.transform=`translate(${e.clientX-r.left-q/2}px,${e.clientY-r.top-q*.8}px) scale(1.25)`}
  dropGhost(){const d=this.drag;this.drag=null;if(d&&d.on){d.n.classList.remove('ghost');this.place(d.n,d.n.dataset.s)}}
  up(e){const d=this.drag;if(!d)return;this.dropGhost();if(d.on){const s=this.at(e);if(s&&s!==d.s&&this.o.legal&&this.o.legal(d.s).includes(s))this.try(d.s,s);else this.paint()}else if(this.was){this.sel=null;this.paint()}}
  async try(a,b){this.sel=null;let p;const pc=this.pos[a];if(pc&&pc[1]==='p'&&(b[1]==='8'||b[1]==='1')&&!this.o.noPromo){p=await this.ask(b,pc[0]);if(!p){this.paint();return}}this.paint();this.o.onMove&&this.o.onMove({from:a,to:b,promotion:p})}
  ask(s,c){return new Promise(res=>{this.busy=true;const x=this.xy(s)[0];this.promo.hidden=false;this.promo.innerHTML=['q','n','r','b'].map(t=>`<button aria-label="${PN[t]}" data-p="${t}" ><img src="${pezzo(c+t,this.set_)}" alt=""></button>`).join('');this.promo.style.left=Math.min(4,Math.max(0,x-1.5))*12.5+'%';
    const h=e=>{e.stopPropagation();const p=e.target.closest?.('[data-p]')?.dataset.p;this.promo.hidden=true;setTimeout(()=>this.busy=false,30);document.removeEventListener('pointerdown',h,true);res(p||null)};setTimeout(()=>document.addEventListener('pointerdown',h,true),30)})}
}
export function legalFrom(ch,s){return ch.moves({square:s,verbose:true}).map(m=>m.to)}
export {Chess};
