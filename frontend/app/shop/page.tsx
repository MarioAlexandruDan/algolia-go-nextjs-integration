'use client';

import { Container } from 'react-bootstrap';
import ProductGrid from '@/components/shop/ProductGrid';

export default function ShopPage() {
  return (
    <Container fluid className="p-4 h-100 d-flex flex-column" style={{ overflow: 'hidden' }}>
      <div className="mb-4 flex-shrink-0">
        <h1 className="display-5 fw-bold mb-2">Shop</h1>
        <p className="text-muted">Browse our collection of products</p>
      </div>
      <div className="flex-grow-1" style={{ overflow: 'hidden' }}>
        <ProductGrid />
      </div>
    </Container>
  );
}
