function buildCompare(first,last,en=false){
 const el=document.createElement('div')
 el.className='progressPhoto'
 const a=en?'Week 0':'Vecka 0',b=en?'Week 4':'Vecka 4'
 el.innerHTML='<div class="compareField"><img alt="'+a+'"><img alt="'+b+'"><span class="timeA">'+a+'</span><span class="timeB">'+b+'</span><div class="compareLine"><b>↔</b></div><input aria-label="'+(en?'Compare site progress':'Jämför byggplatsen')+'" type="range" min="0" max="100" value="50"></div><div class="compareNav"><button type="button">'+a+'</button><button type="button">'+(en?'Compare':'Jämför')+'</button><button type="button">'+b+'</button></div>'
 const ims=el.querySelectorAll('img'),r=el.querySelector('input'),bs=el.querySelectorAll('button')
 ims[0].alt=b;ims[1].alt=a;ims[0].src=last;ims[1].src=first;r.dir="rtl"
 function set(v){
 el.querySelector('.timeA').hidden=v>75;el.querySelector('.timeB').hidden=v<25;el.querySelector('.compareLine').hidden=v===100||v===0;r.value=v;el.style.setProperty('--pos',(100-v)+'%')
 r.setAttribute('aria-valuetext',v===0?a:v===100?b:v===50?(en?'Compare':'Jämför'):b+' '+v+'%')
 bs.forEach((x,i)=>x.setAttribute('aria-pressed',v===i*50))
 }
 bs.forEach((x,i)=>x.onclick=()=>set(i*50))
 r.oninput=()=>set(Number(r.value))
 r.onkeydown=e=>e.stopPropagation()
 set(50);return el
}

function roofSwitch(img,a,b,en=false){
 const nav=document.createElement('div')
 nav.className='roofSwitch'
 const labels=en?['Overview','Detail']:['Översikt','Närbild']
 const name=en?'Illustrated roof damage':'Illustrerad takskada'
 img.alt=en?'Raised ridge flashing on a metal roof · Illustrated roof damage':'Uppvikt nockplåt på ett plåttak · Illustrerad takskada'
 labels.forEach((v,i)=>{const t=document.createElement('button');t.type='button';t.textContent=v;t.setAttribute('aria-pressed',String(i===0));nav.append(t)
 t.onclick=()=>{img.src=i?b.detail:a;Array.from(nav.children).forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))} })
 const note=document.createElement('span');note.textContent=name;nav.append(note)
 return nav
}
function portfolio(root,sets,pics,local){
 const tag=(name,cl,txt)=>{let e=document.createElement(name);e.className=cl;if(txt)e.textContent=txt;return e}
 const num=n=>String(n).padStart(2,'0')
 let state=[1,1,0],group=0
 root.className='folio'
 const nav=tag('div','folioNav'),spread=tag('div','spread'),links=tag('div','contentsList'),left=tag('div','edition'),right=tag('div','plate'),pic=tag('button','plateImage'),photo=new Image(),title=tag('a','plateTitle'),desc=tag('p','plateText'),count=tag('span','plateNo'),foot=tag('div','plateFoot'),ctrl=tag('div','plateControls'),less=tag('button','flip','←'),more=tag('button','flip','→'),intro=tag('div','folioIntro'),expand=tag('span','expandIcon','⤢')
 less.ariaLabel='Föregående bild';more.ariaLabel='Nästa bild';pic.ariaLabel='Visa bilden i full storlek'
 ctrl.append(count,less,more);foot.append(title,ctrl);pic.append(photo,expand);right.append(pic,foot,desc);left.append(links,intro);spread.append(left,right);root.append(nav,spread)
 title.setAttribute('aria-live','polite')
 const showPic=idx=>{
 let list=sets[group].list;idx=(idx+list.length)%list.length;state[group]=idx;let x=list[idx]
 right.querySelector('.progressPhoto')?.remove()
 pic.hidden=x.key==='sectorconstruction'
 if(pic.hidden)pic.after(buildCompare(pics[x.key],pics.week4))
 right.querySelector('.roofSwitch')?.remove()
 if(x.key==='sectordamage')pic.after(roofSwitch(photo,pics[x.key],pics))
 photo.src=pics[x.key];if(x.key!=="sectordamage")photo.alt=x.name;pic.dataset.art=x.key
 title.textContent=x.name;title.href=x.href
 desc.textContent=x.desc;count.textContent=num(idx+1)+' / '+num(list.length)
 Array.from(links.children).forEach((el,i)=>el.setAttribute('aria-pressed',idx===i))
 }
 function change(n){group=n;let part=sets[n]
 Array.from(nav.children).forEach((el,i)=>el.setAttribute('aria-pressed',n===i))
 links.replaceChildren();intro.replaceChildren()
 part.list.forEach((v,i)=>{let b=tag('button','folioItem',v.name);b.dataset.n=num(i+1);b.onclick=()=>showPic(i);links.append(b)})
 part.info.forEach(t=>intro.append(tag('p','',t)))
 showPic(state[n])
 }
 sets.forEach((v,i)=>{let b=tag('button','folioTab',v.title);b.onclick=()=>change(i);nav.append(b)})
 more.onclick=()=>showPic(state[group]+1);less.onclick=()=>showPic(state[group]-1)
 let start;pic.ontouchstart=e=>start=e.touches[0].clientX;pic.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>40){e.preventDefault();showPic(state[group]+(dx<0?1:-1))}}
 pic.onclick=()=>{let dlg=tag('dialog','largePhoto');dlg.append(photo.cloneNode());document.body.append(dlg);dlg.onclick=()=>dlg.close();dlg.onclose=()=>dlg.remove();dlg.showModal()}
 root.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showPic(state[group]+(e.key==='ArrowLeft'?-1:1));if(links.contains(document.activeElement))links.children[state[group]].focus()}}
 change(0)
}


export {portfolio,roofSwitch,buildCompare}
