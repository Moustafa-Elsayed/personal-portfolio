import React from 'react';

export function Art({k}){
  const bg={dash:'#dde3df',learn:'#e4dff0',site:'#f1e4d6',fitout:'#d9e6e8',mobile:'#dfeee6',booking:'#1f2a3a'};
  const ink=k==='booking'?'#fff':'#202427';
  let g=null;
  if(k==='dash')g=<><rect x="30" y="28" width="60" height="124" rx="8" fill="#fff"/><rect x="104" y="28" width="206" height="30" rx="8" fill="#fff"/>{[0,1,2].map(n=><rect key={n} x={104+n*70} y="68" width="64" height="34" rx="8" fill="#fff"/>)}<rect x="104" y="112" width="206" height="40" rx="8" fill="#fff"/>{[14,26,20,34,24,36,30,38].map((h,n)=><rect key={n} x={116+n*24} y={148-h} width="14" height={h} rx="3" fill="#8a9a5b"/>)}</>;
  if(k==='learn')g=<><rect x="30" y="26" width="170" height="96" rx="10" fill="#fff"/><circle cx="115" cy="74" r="22" fill="#7c5cbf"/><path d="M108 63 L130 74 L108 85Z" fill="#fff"/><rect x="214" y="26" width="96" height="44" rx="8" fill="#fff"/><rect x="214" y="78" width="96" height="44" rx="8" fill="#fff"/><rect x="30" y="134" width="280" height="10" rx="5" fill="#fff"/><rect x="30" y="134" width="170" height="10" rx="5" fill="#7c5cbf"/></>;
  if(k==='site')g=<><rect x="30" y="26" width="280" height="14" rx="7" fill="#fff"/><rect x="30" y="52" width="130" height="14" rx="4" fill="#202427"/><rect x="30" y="74" width="100" height="14" rx="4" fill="#202427"/><rect x="30" y="100" width="70" height="22" rx="11" fill="#c96a2b"/><rect x="180" y="52" width="130" height="70" rx="10" fill="#c96a2b" opacity=".75"/>{[0,1,2].map(n=><g key={n}><rect x={30+n*96} y="134" width="88" height="22" rx="6" fill="#fff"/></g>)}</>;
  if(k==='fitout')g=<><rect x="30" y="26" width="132" height="84" rx="8" fill="#2f6f78"/><rect x="170" y="26" width="140" height="40" rx="8" fill="#fff"/><rect x="170" y="74" width="68" height="36" rx="8" fill="#b9a27a"/><rect x="242" y="74" width="68" height="36" rx="8" fill="#fff"/><rect x="30" y="120" width="280" height="14" rx="7" fill="#fff"/><rect x="30" y="140" width="90" height="16" rx="8" fill="#2f6f78"/></>;
  if(k==='mobile')g=<><rect x="125" y="14" width="90" height="152" rx="14" fill="#fff"/><rect x="135" y="26" width="70" height="10" rx="5" fill="#cfe3d8"/>{[0,1,2].map(n=><g key={n}><rect x="135" y={44+n*30} width="70" height="24" rx="6" fill="#eef5f1"/><circle cx="148" cy={56+n*30} r="6" fill="#3e8e6a"/></g>)}<rect x="135" y="140" width="70" height="18" rx="9" fill="#3e8e6a"/></>;
  if(k==='booking')g=<><rect x="30" y="24" width="150" height="132" rx="10" fill="#2b3a50"/>{Array.from({length:20},(_,n)=><rect key={n} x={40+(n%5)*28} y={50+Math.floor(n/5)*24} width="22" height="18" rx="4" fill={n>=7&&n<=10?'#e0b04a':'#3b4d68'}/>)}<circle cx="248" cy="74" r="38" fill="#e8ecf2"/><circle cx="248" cy="74" r="26" fill="#1f2a3a"/><circle cx="248" cy="74" r="12" fill="#5b7aa8"/><rect x="204" y="126" width="88" height="22" rx="11" fill="#e0b04a"/></>;
  return <div className="pm-art2" role="img" aria-label="Illustrative project cover, not an actual screenshot"><svg viewBox="0 0 340 180" width="100%" style={{display:'block',background:bg[k]||'#ddd',color:ink,borderRadius:10}} aria-hidden="true">{g}</svg></div>;
}

export function Cover({p}){
  if(p.art==='booking')return <div className="pm-shot"><img src="/photos/camera-catalog.png" alt="عدسة catalog with one item in the cart" loading="lazy"/></div>;
  return <Art k={p.art}/>;
}
