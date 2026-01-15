'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Nav } from 'react-bootstrap';

export default function SideMenu() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <div className="sidebar d-flex flex-column p-3">
      <Link href="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-decoration-none">
        <span className="fs-4 fw-bold text-primary">ShopApp</span>
      </Link>
      <hr />
      <Nav className="flex-column nav-pills">
        <Nav.Link
          as={Link}
          href="/"
          active={isActive('/')}
          className="mb-2"
        >
          <i className="bi bi-house-door me-2"></i>
          Home
        </Nav.Link>
        <Nav.Link
          as={Link}
          href="/shop"
          active={isActive('/shop') || pathname?.startsWith('/shop/')}
          className="mb-2"
        >
          <i className="bi bi-shop me-2"></i>
          Shop
        </Nav.Link>
      </Nav>
    </div>
  );
}
