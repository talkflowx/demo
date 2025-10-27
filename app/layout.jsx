import './globals.css';

export const metadata = { title: 'TalkFlow X PMS', description: 'Начален UI' };

export default function RootLayout({ children }) {
  return (
    <html lang="bg">
      <body>{children}</body>
    </html>
  );
}
