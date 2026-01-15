'use client';

import Image from 'next/image';
import { Button, ListGroup, Form } from 'react-bootstrap';
import { useCartStore } from '@/store/cartStore';
import { CartItem as CartItemType } from '@/types/cart';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const { product, quantity } = item;

  return (
    <ListGroup.Item className="p-3">
      <div className="d-flex gap-3">
        <div style={{ width: '80px', height: '80px', position: 'relative', flexShrink: 0 }}>
          <Image
            src={product.imageUrl || '/placeholder.png'}
            alt={product.name}
            fill
            style={{ objectFit: 'cover' }}
            className="rounded"
          />
        </div>
        <div className="flex-grow-1">
          <h6 className="mb-1">{product.name}</h6>
          <p className="text-muted small mb-2">${product.price.toFixed(2)}</p>
          <div className="d-flex align-items-center gap-2">
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => updateQuantity(product.objectID, quantity - 1)}
            >
              <i className="bi bi-dash"></i>
            </Button>
            <Form.Control
              type="number"
              value={quantity}
              onChange={(e) => {
                const newQuantity = parseInt(e.target.value) || 1;
                updateQuantity(product.objectID, newQuantity);
              }}
              style={{ width: '60px', textAlign: 'center' }}
              min="1"
              size="sm"
            />
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => updateQuantity(product.objectID, quantity + 1)}
            >
              <i className="bi bi-plus"></i>
            </Button>
            <Button
              variant="outline-danger"
              size="sm"
              className="ms-auto"
              onClick={() => removeItem(product.objectID)}
            >
              <i className="bi bi-trash"></i>
            </Button>
          </div>
        </div>
      </div>
      <div className="text-end mt-2">
        <strong>${(product.price * quantity).toFixed(2)}</strong>
      </div>
    </ListGroup.Item>
  );
}
