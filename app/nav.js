import Link from 'next/link';
import { can } from '../lib/auth';

export default function Nav({ me, active }) {
  const items = [['/', 'Dashboard', 'dash']];
  if (can(me, 'all')) items.push(['/employees', 'Employees', 'emp']);
  return (
    <header className="top">
      <b>Zyla Review</b>
      <nav>{items.map(([h, l, k]) => <Link key={k} href={h} className={'nl' + (active === k ? ' on' : '')}>{l}</Link>)}</nav>
      <span className="mu">{me.name} ({me.role})</span>
      <form action="/auth/signout" method="post"><button className="btn ghost">Sign out</button></form>
    </header>
  );
}
