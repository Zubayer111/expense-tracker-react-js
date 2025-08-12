import React from 'react';
import { ListGroup } from 'react-bootstrap';
import TransactionItem from './TransactionItem';

function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div>
      <h4>History</h4>
      <ListGroup>
        {transactions.length === 0 && 
          <ListGroup.Item>No transactions yet</ListGroup.Item>
        }
        {transactions.map(t => (
          <TransactionItem 
            key={t.id} 
            transaction={t} 
            deleteTransaction={deleteTransaction} 
          />
        ))}
      </ListGroup>
    </div>
  );
}

export default TransactionList;
