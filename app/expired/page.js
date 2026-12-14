export const metadata = { title: 'Page unavailable' };
export default function Expired() {
  return (
    <main style={{ maxWidth: 440, margin: '12vh auto', padding: 20, textAlign: 'center' }}>
      <h2>This page is currently unavailable</h2>
      <p style={{ color: '#666' }}>The subscription for this page has ended. If you are the business owner, please contact your service provider to renew it.</p>
    </main>
  );
}
