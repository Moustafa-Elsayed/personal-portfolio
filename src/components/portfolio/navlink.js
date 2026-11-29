'use client';
import React from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';

export function NavLink({to,end,children,className,style}){
  const p=usePathname();
  const active=end?p===to:(p===to||p.startsWith(to+'/'));
  return <Link href={to} style={style} className={(className||'')+(active?' active':'')}>{children}</Link>;
}
