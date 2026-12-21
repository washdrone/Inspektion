'use client'
import Image from 'next/image'
import {useEffect,useRef} from 'react'
import {usePathname} from 'next/navigation'
import {portfolio,buildCompare,roofSwitch} from './gallery'
import gallery from './gallery.json'
const {sets,urls,routes}=gallery
export function photoKey(p:string){return (routes as Record<string,string>)[p]}
export function Gallery(){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{const el=ref.current!;portfolio(el,sets,urls,false);return ()=>el.replaceChildren()},[])
 return <div ref={ref}/>
}
export function SurveyPhoto({path,name,id,home}:{path:string,name:string,id:string,home:boolean}){
 const ref=useRef<HTMLDivElement>(null)
 const src=(urls as Record<string,string>)[id], en=path.startsWith('/en/')
 useEffect(()=>{
 const el=ref.current
 if(!el)return
 if(id==='sectorconstruction')el.append(buildCompare(src,urls.week4,en))
 if(id==='sectordamage')el.append(roofSwitch(el.querySelector('img'),src,urls,en))
 return ()=>el.querySelectorAll('.roofSwitch,.progressPhoto').forEach(x=>x.remove())
 },[id,src,en])
 if(home)return <div className="coverPhoto" aria-hidden="true">
   <Image src={src} alt="" fill priority fetchPriority="high" quality={74} sizes="100vw"
     style={{objectFit:'cover',objectPosition:'var(--sd-cover-position)'}}/>
 </div>
 if(id==='sectorconstruction')return <div ref={ref} className="buildSlot"/>
 const button=<button className="imageView" type="button" onClick={e=>{
 const d=document.createElement('dialog');d.className='largePhoto'
 d.append(e.currentTarget.querySelector('img')!.cloneNode());document.body.append(d)
 d.onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()
 }}><img src={src} alt={name}/></button>
 if(id==='sectordamage')return <div ref={ref} className="roofPair">{button}</div>
 if(id.startsWith('/images/'))return <figure className="reportFull"><a href={src} target="_blank" rel="noopener noreferrer"><img src={src} alt={name}/></a></figure>
 return button
}
export function Tables(){
 const path=usePathname()
 useEffect(()=>{
 const labels:HTMLElement[]=[]
 for(const t of Array.from(document.querySelectorAll('main table'))){
 const headers=Array.from(t.querySelectorAll('thead th'),c=>c.textContent)
 if(!headers.length)continue
 t.parentElement?.classList.add('sdTableWrap')
 t.setAttribute('role','table')
 t.querySelectorAll('thead,tbody,tr,th,td').forEach(c=>c.setAttribute('role',({TR:'row',TH:'columnheader',TD:'cell'} as Record<string,string>)[c.tagName]||'rowgroup'))
 t.querySelectorAll<HTMLTableCellElement>('td').forEach(c=>{
 const label=document.createElement('span');label.className='sdHeading';label.setAttribute('aria-hidden','true')
 label.textContent=headers[c.cellIndex];c.prepend(label);labels.push(label)
 })
 }
 return ()=>labels.forEach(x=>x.remove())
 },[path])
 return null
}
