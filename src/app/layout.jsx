import '../styles/globals.css'

export const metadata = {
  title: 'Blogs App',
  description: 'A collection of AI CRM and Food blogs',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}
