'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Container, Row, Col, Button, Badge, Spinner, Alert } from 'react-bootstrap';
import { Product } from '@/types/product';
import { productAPI } from '@/lib/api';
import { useCartStore } from '@/store/cartStore';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    if (id) {
      loadProduct();
    }
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getById(id);
      setProduct(response.data);
    } catch (err) {
      setError('Failed to load product');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity);
      alert(`Added ${quantity} ${product.name} to cart!`);
    }
  };

  if (loading) {
    return (
      <Container className="p-4 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container className="p-4">
        <Alert variant="danger">{error || 'Product not found'}</Alert>
      </Container>
    );
  }

  return (
    <Container className="p-4">
      <Row className="g-4">
        <Col md={6}>
          <div style={{ position: 'relative', width: '100%', height: '500px' }}>
            <Image
              src={product.imageUrl || '/placeholder.png'}
              alt={product.name}
              fill
              style={{ objectFit: 'cover' }}
              className="rounded"
            />
          </div>
        </Col>
        <Col md={6}>
          <div className="mb-3">
            <Badge bg="secondary" className="me-2">{product.category}</Badge>
            <Badge bg={product.inStock ? 'success' : 'danger'}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </Badge>
          </div>

          <h1 className="display-5 mb-3">{product.name}</h1>

          <div className="d-flex align-items-center mb-3">
            <div className="star-rating fs-5 me-3">
              {'★'.repeat(Math.round(product.rating))}
              {'☆'.repeat(5 - Math.round(product.rating))}
            </div>
            <span className="text-muted">({product.reviewCount} reviews)</span>
          </div>

          <h2 className="text-primary mb-4">${product.price.toFixed(2)}</h2>

          <p className="lead mb-4">{product.description}</p>

          <div className="mb-3">
            <strong>Brand:</strong> {product.brand}
          </div>

          {product.tags && product.tags.length > 0 && (
            <div className="mb-4">
              <strong>Tags:</strong>{' '}
              {product.tags.map((tag, index) => (
                <Badge key={index} bg="light" text="dark" className="me-1">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {product.inStock && (
            <div className="d-flex gap-3 align-items-center">
              <div className="d-flex align-items-center gap-2">
                <Button
                  variant="outline-secondary"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <i className="bi bi-dash"></i>
                </Button>
                <input
                  type="number"
                  className="form-control text-center"
                  style={{ width: '80px' }}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                />
                <Button
                  variant="outline-secondary"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <i className="bi bi-plus"></i>
                </Button>
              </div>
              <Button
                variant="primary"
                size="lg"
                className="flex-grow-1"
                onClick={handleAddToCart}
              >
                <i className="bi bi-cart-plus me-2"></i>
                Add to Cart
              </Button>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
}
