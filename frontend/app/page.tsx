'use client';

import Link from 'next/link';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';

export default function HomePage() {
  return (
    <Container fluid className="p-0 h-100" style={{ overflowY: 'auto' }}>
      {/* Hero Section */}
      <div className="bg-primary text-white py-5">
        <Container className="py-5">
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 className="display-3 fw-bold mb-4">Welcome to ShopApp</h1>
              <p className="lead mb-4">
                Discover amazing products at great prices. Browse our collection of electronics, clothing, books, and more!
              </p>
              <Link href="/shop">
                <Button variant="light" size="lg">
                  Start Shopping <i className="bi bi-arrow-right ms-2"></i>
                </Button>
              </Link>
            </Col>
            <Col lg={6} className="d-none d-lg-block text-center">
              <i className="bi bi-shop fs-1" style={{ fontSize: '200px' }}></i>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <Container className="py-5">
        <h2 className="text-center mb-5">Why Shop With Us?</h2>
        <Row className="g-4">
          <Col md={4}>
            <Card className="text-center h-100 border-0 shadow-sm">
              <Card.Body className="p-4">
                <div className="text-primary mb-3">
                  <i className="bi bi-truck fs-1"></i>
                </div>
                <Card.Title>Fast Shipping</Card.Title>
                <Card.Text className="text-muted">
                  Get your orders delivered quickly with our reliable shipping partners.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center h-100 border-0 shadow-sm">
              <Card.Body className="p-4">
                <div className="text-primary mb-3">
                  <i className="bi bi-shield-check fs-1"></i>
                </div>
                <Card.Title>Secure Payments</Card.Title>
                <Card.Text className="text-muted">
                  Shop with confidence using our secure payment processing system.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center h-100 border-0 shadow-sm">
              <Card.Body className="p-4">
                <div className="text-primary mb-3">
                  <i className="bi bi-arrow-repeat fs-1"></i>
                </div>
                <Card.Title>Easy Returns</Card.Title>
                <Card.Text className="text-muted">
                  Not satisfied? Return your items hassle-free within 30 days.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Categories Section */}
      <div className="bg-light py-5">
        <Container>
          <h2 className="text-center mb-5">Shop by Category</h2>
          <Row className="g-4">
            {['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports'].map((category) => (
              <Col key={category} md={6} lg={4}>
                <Card className="h-100 border-0 shadow-sm category-card">
                  <Card.Body className="d-flex align-items-center justify-content-between p-4">
                    <h5 className="mb-0">{category}</h5>
                    <Link href={`/shop?category=${encodeURIComponent(category)}`}>
                      <Button variant="outline-primary">
                        Browse <i className="bi bi-arrow-right ms-1"></i>
                      </Button>
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* CTA Section */}
      <Container className="py-5 text-center">
        <h2 className="mb-4">Ready to Start Shopping?</h2>
        <p className="lead text-muted mb-4">
          Explore our full collection of products and find exactly what you need.
        </p>
        <Link href="/shop">
          <Button variant="primary" size="lg">
            <i className="bi bi-cart me-2"></i>
            Go to Shop
          </Button>
        </Link>
      </Container>
    </Container>
  );
}
