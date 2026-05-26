export const metadata = {
  title: 'Alex Rivera - Premium 3D Portfolio',
  description: 'Ultra dark futuristic 3D developer portfolio with cinematic animations',
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0a0a0a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Fira+Code:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-dark-primary overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
