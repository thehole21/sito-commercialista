'use client';
import {useState} from 'react';
export default function MapPreview(){
 const [active,setActive]=useState(false);
 return <div className="mini-map">{active?
 <iframe title="Palazzo Fontana, via Nomentana 761 a Roma" src="https://maps.google.com/maps?q=Via%20Nomentana%20761%20Roma%20Italia&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer"/>:
 <button type="button" onClick={()=>setActive(true)}>Mostra la mappa di Google Maps</button>}</div>
}