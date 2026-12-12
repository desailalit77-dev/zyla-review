import './globals.css';

export const metadata = { title: 'Zyla Review Panel', description: 'Google review collection platform' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
