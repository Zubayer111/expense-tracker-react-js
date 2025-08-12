import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';

function TransactionForm({ addTransaction }) {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('income'); // NEW

  const onSubmit = (e) => {
    e.preventDefault();
    if (!text || !amount) return;

    const finalAmount = type === 'income' ? +amount : -Math.abs(amount);

    const newTransaction = {
      id: Date.now(),
      text,
      amount: finalAmount
    };

    addTransaction(newTransaction);
    setText('');
    setAmount('');
    setType('income');
  };

  return (
    <Form onSubmit={onSubmit} className="mb-4">
      <Row className="g-2">
        <Col md={4}>
          <Form.Control
            type="text"
            placeholder="Enter description..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </Col>
        <Col md={3}>
          <Form.Control
            type="number"
            placeholder="Enter amount..."
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </Col>
        <Col md={3}>
          <Form.Select
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </Form.Select>
        </Col>
        <Col md={2}>
          <Button type="submit" className="w-100" variant="primary">
            Add
          </Button>
        </Col>
      </Row>
    </Form>
  );
}

export default TransactionForm;
