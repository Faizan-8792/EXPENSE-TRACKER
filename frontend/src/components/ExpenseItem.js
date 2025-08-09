import React from 'react';

const ExpenseItem = ({ expense, onDelete }) => {
  return (
    <div style={styles.container}>
      <span>{expense.description} - ₹{expense.amount}</span>
      <button onClick={() => onDelete(expense.id)} style={styles.button}>Delete</button>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    margin: '8px 0',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '5px'
  },
  button: {
    backgroundColor: 'red',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    cursor: 'pointer'
  }
};

export default ExpenseItem;
