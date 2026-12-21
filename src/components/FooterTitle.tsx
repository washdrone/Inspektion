'use client'
import {useState} from 'react'
export function FooterTitle({title}:{title:string}){
 const [open,setOpen]=useState(false)
 return <h3 className="text-xs font-semibold uppercase tracking-widest text-dark-300"><span>{title}</span><button type="button" aria-expanded={open} onClick={()=>setOpen(!open)}>{title}</button></h3>
}