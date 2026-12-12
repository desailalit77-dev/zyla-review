export default function NoAccess() {
  return (
    <main style={{ maxWidth: 440, marginTop: 80 }}>
      <div className="panel">
        <h2 style={{ margin: '0 0 6px' }}>No access</h2>
        <p className="mu">You are signed in, but this account has no profile or has been turned off. Ask your admin to set it up.</p>
        <form action="/auth/signout" method="post"><button className="btn">Sign out</button></form>
      </div>
    </main>
  );
}
