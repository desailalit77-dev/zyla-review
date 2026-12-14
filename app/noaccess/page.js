export default async function NoAccess({ searchParams: sp0 }) {
  const searchParams = (await sp0) || {};
  return (
    <main style={{ maxWidth: 520, marginTop: 80 }}>
      <div className="panel">
        <h2 style={{ margin: '0 0 6px' }}>No access</h2>
        <p className="mu">You are signed in, but this account has no profile or has been turned off. Ask your admin to set it up.</p>
        {searchParams?.why && <p style={{ fontSize: 13 }}><b>Reason:</b> {String(searchParams.why).slice(0, 200)}<br /><b>Login id:</b> {String(searchParams.id || '').slice(0, 40)}</p>}
        <form action="/auth/signout" method="post"><button className="btn">Sign out</button></form>
      </div>
    </main>
  );
}
