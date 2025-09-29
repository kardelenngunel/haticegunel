'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setIsOpen(false);
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { href: "/", text: "ANA SAYFA" },
    { href: "/islemler", text: "HİZMETLER" },
    { href: "/hakkimizda", text: "HAKKIMIZDA" },
    { href: "/urunler", text: "ÜRÜNLER" },
    { href: "/iletisim", text: "İLETİŞİM" }
  ];

  return (
    <header
      style={{
        backgroundColor: 'rgba(0,0,0,1)', // tam siyah
        boxShadow: '0 4px 6px rgba(0,0,0,0.5)',
        position: 'sticky',
        top: 0,
        zIndex: 99,
        width: '100%',
      }}
    >
      <nav
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
          <Image src="/images/tamam bu.png" alt="Logo" width={64} height={64} />
        </Link>

        {/* Masaüstü Menü */}
        {!isMobile && (
          <ul
            style={{
              display: 'flex',
              listStyle: 'none',
              margin: 0,
              padding: 0,
              gap: 32,
              textAlign: 'center'
            }}
          >
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  style={{
                    color: pathname === item.href ? '#22c55e' : '#fff',
                    fontWeight: pathname === item.href ? '700' : '500',
                    fontSize: pathname === item.href ? 18 : 16,
                    padding: '8px 12px',
                    borderBottom:
                      pathname === item.href ? '4px solid #22c55e' : 'none',
                    borderRadius: 6,
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#22c55e')}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color =
                      pathname === item.href ? '#22c55e' : '#fff')
                  }
                >
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {/* Masaüstü Sosyal */}
        {!isMobile && (
          <div
            style={{
              display: 'flex',
              gap: 12,
              alignItems: 'center',
            }}
          >
            <a
              href="https://www.instagram.com/haticegunel_healthybeauty/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/ınstagram-Photoroom.png"
                alt="Instagram"
                width={32}
                height={32}
                style={{
                  borderRadius: '50%',
                  border: '1px solid white',
                  backgroundColor: 'rgba(0,0,0,0.8)',
                }}
              />
            </a>
            <a
              href="https://wa.me/905537363261"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/whatsapp.png"
                alt="Whatsapp"
                width={32}
                height={32}
                style={{
                  borderRadius: '50%',
                  border: '1px solid #22c55e',
                  backgroundColor: 'rgba(0,0,0,0.8)',
                }}
              />
            </a>
          </div>
        )}

        {/* Hamburger Butonu - Mobilde */}
        {isMobile && (
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
          >
            <Image
              src={isOpen ? '/images/close.png' : '/images/menu.png'}
              alt="Menu"
              width={32}
              height={32}
              style={{ filter: 'invert(1) brightness(200%)' }}

            />
          </button>
        )}
      </nav>

      {/* Mobil Menü */}
      {isMobile && isOpen && (
        <div
          style={{
            backgroundColor: '#000', // tam siyah
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center', // yatay ortala
            justifyContent: 'center',
          }}
        >
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              width: '100%',
              maxWidth: 300,
              textAlign: 'center',
            }}
          >
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  style={{
                    color: pathname === item.href ? '#22c55e' : '#fff',
                    fontWeight: pathname === item.href ? '700' : '500',
                    fontSize: 16,
                    padding: '8px 12px',
                    borderRadius: 6,
                    textDecoration: 'none',
                    display: 'block',
                    transition: 'all 0.3s',
                  }}
                  onClick={() => setIsOpen(false)}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#22c55e')}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color =
                      pathname === item.href ? '#22c55e' : '#fff')
                  }
                >
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
          <div
            style={{
              display: 'flex',
              gap: 12,
              marginTop: 16,
            }}
          >
            <a
              href="https://www.instagram.com/haticegunel_healthybeauty/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/ınstagram-Photoroom.png"
                alt="Instagram"
                width={32}
                height={32}
                style={{
                  borderRadius: '50%',
                  border: '1px solid white',
                  backgroundColor: 'rgba(0,0,0,0.8)',
                }}
              />
            </a>
            <a
              href="https://wa.me/905537363261"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/whatsapp.png"
                alt="Whatsapp"
                width={32}
                height={32}
                style={{
                  borderRadius: '50%',
                  border: '1px solid #22c55e',
                  backgroundColor: 'rgba(0,0,0,0.8)',
                }}
              />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
