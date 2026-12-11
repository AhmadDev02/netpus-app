import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="np-footer">
      <div className="np-container np-footer-inner">
        <p style={{ margin: 0 }}>
          NetPus Perpustakaan Digital. Data katalog bersumber dari Google Books API.
        </p>
        <div className="np-footer-links">
          <Link to="/privacy">Kebijakan Privasi</Link>
          <Link to="/terms">Ketentuan Penggunaan</Link>
        </div>
      </div>
    </footer>
  );
}
