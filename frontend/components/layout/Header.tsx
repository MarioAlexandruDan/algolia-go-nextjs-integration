'use client';

import { useState } from 'react';
import { Container, Navbar, Button, Badge } from 'react-bootstrap';
import { useCartStore } from '@/store/cartStore';
import Cart from '@/components/cart/Cart';

export default function Header() {
  const [showCart, setShowCart] = useState(false);
  const getTotalItems = useCartStore((state) => state.getTotalItems);
  const totalItems = getTotalItems();

  return (
    <>
      <Navbar bg="white" className="border-bottom shadow-sm flex-shrink-0">
        <Container fluid>
          <Navbar.Brand className="fw-bold">Shop</Navbar.Brand>
          <div className="d-flex align-items-center">
            <Button
              variant="outline-primary"
              className="position-relative"
              onClick={() => setShowCart(true)}
            >
              <i className="bi bi-cart3"></i>
              {totalItems > 0 && (
                <Badge
                  bg="danger"
                  pill
                  className="position-absolute top-0 start-100 translate-middle"
                >
                  {totalItems}
                </Badge>
              )}
            </Button>
          </div>
        </Container>
      </Navbar>

      <Cart show={showCart} onHide={() => setShowCart(false)} />
    </>
  );
}
