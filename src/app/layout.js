import './globals.css'
import Navbar from '../components/ui/Navbar'
import Footer from '../components/ui/Footer'

export const metadata = {
  title: 'BBB Permeability Prediction',
  description: 'Blood-Brain Barrier Permeability Prediction Tool',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-wrapper">
          <Navbar />
          <main className="main-content">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}