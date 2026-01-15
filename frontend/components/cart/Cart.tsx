'use client';

import { Offcanvas, Button, ListGroup } from 'react-bootstrap';
import { useCartStore } from '@/store/cartStore';
import CartItem from './CartItem';

interface CartProps {
  show: boolean;
  onHide: () => void;
}

export default function Cart({ show, onHide }: CartProps) {
  const items = useCartStore((state) => state.items);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);

  const totalPrice = getTotalPrice();

  return (
    <Offcanvas show={show} onHide={onHide} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Shopping Cart</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className="d-flex flex-column">
        {items.length === 0 ? (
          <div className="text-center text-muted flex-grow-1 d-flex align-items-center justify-content-center">
            <div>
              <i className="bi bi-cart-x fs-1 d-block mb-3"></i>
              <p>Your cart is empty</p>
            </div>
          </div>
        ) : (
          <>
            <ListGroup variant="flush" className="flex-grow-1 overflow-auto">
              {items.map((item) => (
                <CartItem key={item.product.objectID} item={item} />
              ))}
            </ListGroup>

            <div className="border-top pt-3 mt-3">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Total:</h5>
                <h5 className="mb-0 text-primary">${totalPrice.toFixed(2)}</h5>
              </div>
              <div className="d-grid gap-2">
                <Button variant="primary" size="lg">
                  Checkout
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => {
                    if (confirm('Are you sure you want to clear your cart?')) {
                      clearCart();
                    }
                  }}
                >
                  Clear Cart
                </Button>
              </div>
            </div>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
}
