import Link from 'next/link';
import { can } from '../lib/auth';
import ProfileModal from '../components/ProfileModal';

export default function Nav({ me, active }) {
  const items = [['/', 'Dashboard', 'dash']];
  if (can(me, 'all')) items.push(['/employees', 'Employees', 'emp']);
  if (can(me, 'all') || can(me, 'payment')) items.push(['/payments', 'Payment History', 'pay']);
  items.push(['/whatsapp', 'WhatsApp Setting', 'wa']);
  return (
    <header className="top">
      <b>Zyla Review</b>
      <nav>{items.map(([h, l, k]) => <Link key={k} href={h} className={'nl' + (active === k ? ' on' : '')}>{l}</Link>)}</nav>
      <span className="mu">Welcome, <b style={{ color: 'var(--tx)' }}>{me.name}</b> ({me.role})</span>
      <ProfileModal name={me.name} email={me.email} />
      <form action="/auth/signout" method="post"><button className="btn ghost">Sign out</button></form>
    </header>
  );
}
