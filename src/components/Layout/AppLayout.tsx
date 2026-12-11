import { ReactNode } from 'react';
import Footer from '../Footer/Footer';
import Navbar from '../Navbar/Navbar';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="np-shell">
      <Navbar />
      <main id="main-content" className="np-main">
        {children}
      </main>
      <Footer />
    </div>
  );
}
