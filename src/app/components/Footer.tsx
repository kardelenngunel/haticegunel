import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section links">
          <h2>Kategoriler</h2>
          <ul>
            <li><Link href="/">Ana Sayfa</Link></li>
            <li><Link href="/islemler">Hizmetler</Link></li>
            <li><Link href="/hakkimizda">Hakkımızda</Link></li>
            <li><Link href="/urunler">Ürünler</Link></li>
            <li><Link href="/iletisim">İletişim</Link></li>
          </ul>
        </div>
        <div className="footer-section contact">
          <h2>İletişim</h2>
          <ul>
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#FFFFFF" style={{verticalAlign:'middle',marginRight:10}}><path d="M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47Zm0 80q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-400Zm0 80q-117 0-198.5-81.5T200-480q0-117 81.5-198.5T480-760q117 0 198.5 81.5T760-480q0 117-81.5 198.5T480-320Z"/></svg>
              Kavaklı Mah. 2499. Sk. Olgaç İnşaat Beyaz Evler
            </li>
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#FFFFFF" style={{verticalAlign:'middle',marginRight:10}}><path d="M760-480q0-117-81.5-198.5T480-760v-80q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480h-80Zm-160 0q0-50-35-85t-85-35v-80q83 0 141.5 58.5T680-480h-80Zm198 360q-125 0-247-54.5T329-329Q229-429 174.5-551T120-798q0-18 12-30t30-12h162q14 0 25 9.5t13 22.5l26 140q2 16-1 27t-11 19l-97 98q20 37 47.5 71.5T387-386q31 31 65 57.5t72 48.5l94-94q9-9 23.5-13.5T670-390l138 28q14 4 23 14.5t9 23.5v162q0 18-12 30t-30 12ZM241-600l66-66-17-94h-89q5 41 14 81t26 79Zm358 358q39 17 79.5 27t81.5 13v-88l-94-19-67 67ZM241-600Zm358 358Z"/></svg>
              +90 553 736 32 61
            </li>
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#FFFFFF" style={{verticalAlign:'middle',marginRight:10}}><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z"/></svg>
              <a href="mailto:htc.gnl@outlook.com" style={{color:'#fff'}}>htc.gnl@outlook.com</a>
            </li>
          </ul>
        </div>
        <div className="footer-section social">
          <h2>Sosyal Medya</h2>
          <a href="https://www.instagram.com/haticegunel_healthybeauty/" className="social-icon" target="_blank" rel="noopener noreferrer">
            <Image src="/images/ıg.png" alt="Instagram Logo" width={32} height={32} style={{display:'inline-block',marginRight:8}} />
          </a>
          <a href="https://wa.me/905537363261" className="social-icon" target="_blank" rel="noopener noreferrer">
            <Image src="/images/wp.png" alt="Whatsapp Logo" width={32} height={32} style={{display:'inline-block'}} />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Hatice Günel Healthy Beauty. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
} 
