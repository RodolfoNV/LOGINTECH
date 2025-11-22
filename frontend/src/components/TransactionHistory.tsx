import React from 'react';

interface Transaction {
  id: string;
  type: 'loan' | 'payment' | 'fee' | 'bonus';
  amount: number;
  date: Date;
  description: string;
  status: 'completed' | 'pending' | 'failed';
}

interface TransactionHistoryProps {
  transactions: Transaction[];
}

export default function TransactionHistory({ transactions }: TransactionHistoryProps) {
  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'loan': return '📥';
      case 'payment': return '📤';
      case 'fee': return '💸';
      case 'bonus': return '🎁';
      default: return '🔔';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#4CAF50';
      case 'pending': return '#FF9800';
      case 'failed': return '#F44336';
      default: return '#9E9E9E';
    }
  };

  return (
    <div className="transaction-history">
      <h3>📊 Historial de Transacciones</h3>
      
      <div className="transactions-list">
        {transactions.map(transaction => (
          <div key={transaction.id} className="transaction-item">
            <div className="transaction-icon">
              {getTransactionIcon(transaction.type)}
            </div>
            
            <div className="transaction-details">
              <div className="transaction-main">
                <span className="description">{transaction.description}</span>
                <span 
                  className={`amount ${transaction.type === 'payment' || transaction.type === 'fee' ? 'negative' : 'positive'}`}
                >
                  {transaction.type === 'payment' || transaction.type === 'fee' ? '-' : '+'}
                  ${transaction.amount}
                </span>
              </div>
              
              <div className="transaction-meta">
                <span className="date">
                  {transaction.date.toLocaleDateString()}
                </span>
                <span 
                  className="status"
                  style={{ color: getStatusColor(transaction.status) }}
                >
                  ● {transaction.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}