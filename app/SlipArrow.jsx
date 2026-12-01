'use client';
import {useState} from 'react';
import {Hand, RotateCcw} from 'lucide-react';

// Each stroke is a piece of the jellyfish. The tentacles have open exits below.
const tentacles = [
  'M91 107 C76 121 100 128 91 141 S72 157 81 171',
  'M108 110 C121 126 97 130 108 149 S123 166 115 183',
  'M134 107 C149 123 123 135 136 152 S149 166 142 176',
  'M153 103 C166 115 147 126 158 139 S174 153 165 163'
];
export default function SlipArrow() {
  const [cleared, setCleared] = useState(0);
  const finished = cleared === tentacles.length;
  return <div className="ocean-study">
    <svg className="jelly" viewBox="0 0 240 200" aria-label="An illustrated jellyfish made of winding arrows" role="img">
      <defs><marker id="tip" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="3" markerHeight="3" orient="auto"><path d="M1 1 6 4 1 7" fill="none" stroke="#aaf4db" strokeWidth="1.7" strokeLinejoin="round"/></marker></defs>
      <g fill="none" stroke="#aaf4db" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#tip)">
        <path d="M64 95 C65 54 96 29 126 32 S179 63 178 94"/>
        <path d="M76 89 C82 55 111 37 135 46 S162 68 167 84"/>
        <path d="M88 87 Q105 53 128 57 Q145 58 153 78"/>
        <path d="M66 100 Q79 111 90 99 T113 99 T137 98 T160 96 L172 98"/>
      </g>
      {tentacles.map((d,i)=><g key={d}>
        {i<cleared && <path d={d} className="dot-trail"/>}
        <path d={d} className={'swimmer'+(i<cleared?' departed':'')} markerEnd="url(#tip)"/>
      </g>)}
    </svg>
    <button type="button" className="sample-button" onClick={()=>setCleared(finished?0:cleared+1)}>
      {finished?<RotateCcw size={15}/>:<Hand size={15}/>} {finished?'Replay preview':'Release an arrow'}
    </button>
    <span className="sr-only" aria-live="polite">{cleared} of 4 sample arrows released</span>
  </div>;
}
