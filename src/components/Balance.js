import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';

function Balance({ transactions }) {
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, val) => acc + val, 0);
  const income = amounts.filter(a => a > 0).reduce((acc, val) => acc + val, 0);
  const expense = amounts.filter(a => a < 0).reduce((acc, val) => acc + val, 0);

  return (
    <Row className="mb-4">
      <Col>
        <Card className="text-center">
          <Card.Body>
            <h4>Balance</h4>
            <h2>${total.toFixed(2)}</h2>
          </Card.Body>
        </Card>
      </Col>
      <Col>
        <Card className="text-center">
          <Card.Body>
            <h4>Income</h4>
            <h2 className="text-success">+${income.toFixed(2)}</h2>
          </Card.Body>
        </Card>
      </Col>
      <Col>
        <Card className="text-center">
          <Card.Body>
            <h4>Expense</h4>
            <h2 className="text-danger">${Math.abs(expense).toFixed(2)}</h2>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

export default Balance;
