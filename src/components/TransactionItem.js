import React from 'react';
import { ListGroup, Button } from 'react-bootstrap';

function TransactionItem({ transaction, deleteTransaction }) {
  const sign = transaction.amount > 0 ? '+' : '-';
  const variant = transaction.amount > 0 ? 'success' : 'danger';

  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center" variant={transaction.amount > 0 ? 'success' : 'danger'}>

      <span>{transaction.text}</span>
      <div>
        <span className={`text-${variant} me-3`}>
          {sign}${Math.abs(transaction.amount).toFixed(2)}
        </span>
        <Button 
          variant="outline-danger" 
          size="sm"
          onClick={() => deleteTransaction(transaction.id)}
        >
          ❌
        </Button>
      </div>
    </ListGroup.Item>
  );
}

export default TransactionItem;
