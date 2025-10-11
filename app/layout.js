import './globals.css'

export const metadata = {
  title: 'Benjafa',
  description: 'Inspired by the NDIC, NIBSS',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}