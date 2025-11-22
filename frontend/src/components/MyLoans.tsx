import React from "react";

interface MyLoansProps {
  loans: any[];
  onPay: (id: string) => void;
  onApprove?: (id: string) => void; // Prop opcional agregada
}

export default function MyLoans({ loans, onPay, onApprove }: MyLoansProps) {
  const formatDate = (date: any) => {
    if (!date) return 'No especificada';
    if (date instanceof Date) return date.toLocaleDateString('es-MX');
    try {
      return new Date(date).toLocaleDateString('es-MX');
    } catch {
      return String(date);
    }
  };

  const getStatusInfo = (loan: any) => {
    if (loan.paid) return { text: "✅ Pagado", color: "#00ff88" };
    if (loan.status === 'pending') return { text: "⏳ Pendiente", color: "#ffaa00" };
    if (loan.status === 'active') return { text: "💰 Activo", color: "#00aaff" };
    if (loan.status === 'overdue') return { text: "⚠️ Vencido", color: "#ff4444" };
    return { text: "📋 Pendiente", color: "#888" };
  };

  // Separar préstamos por estado
  const pendingLoans = loans.filter(loan => loan.status === 'pending' || (!loan.paid && !loan.status));
  const activeLoans = loans.filter(loan => loan.status === 'active' || (!loan.paid && loan.status !== 'pending'));
  const paidLoans = loans.filter(loan => loan.paid || loan.status === 'paid');

  return (
    <div className="section">
      <h2 className="section-title">Mis Préstamos</h2>
      
      {loans.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💰</div>
          <h3>No tienes préstamos</h3>
          <p>Solicita tu primer préstamo para comenzar</p>
        </div>
      ) : (
        <div className="loans-container">
          {/* Préstamos Pendientes de Aprobación */}
          {pendingLoans.length > 0 && (
            <div className="loan-section">
              <h3>⏳ Préstamos Pendientes</h3>
              <div className="loans-grid">
                {pendingLoans.map(loan => {
                  const statusInfo = getStatusInfo(loan);
                  return (
                    <div className="card loan-card" key={loan.id}>
                      <div className="loan-header">
                        <h4>{loan.purpose || "Préstamo Personal"}</h4>
                        <span style={{ color: statusInfo.color, fontWeight: 'bold' }}>
                          {statusInfo.text}
                        </span>
                      </div>
                      <p><b>Monto:</b> ${loan.amount || loan.principal || 0}</p>
                      <p><b>Interés:</b> {loan.interestRate || loan.interest || 0}%</p>
                      <p><b>Fecha:</b> {formatDate(loan.date)}</p>
                      {onApprove && (
                        <button 
                          className="button-primary" 
                          onClick={() => onApprove(loan.id)}
                        >
                          ✅ Aprobar Préstamo
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Préstamos Activos */}
          {activeLoans.length > 0 && (
            <div className="loan-section">
              <h3>💰 Préstamos Activos</h3>
              <div className="loans-grid">
                {activeLoans.map(loan => {
                  const statusInfo = getStatusInfo(loan);
                  return (
                    <div className="card loan-card" key={loan.id}>
                      <div className="loan-header">
                        <h4>{loan.purpose || "Préstamo Personal"}</h4>
                        <span style={{ color: statusInfo.color, fontWeight: 'bold' }}>
                          {statusInfo.text}
                        </span>
                      </div>
                      <p><b>Monto:</b> ${loan.amount || loan.principal || 0}</p>
                      <p><b>Restante:</b> ${loan.remaining || loan.amount || 0}</p>
                      <p><b>Interés:</b> {loan.interestRate || loan.interest || 0}%</p>
                      <p><b>Vence:</b> {formatDate(loan.dueDate)}</p>
                      <button 
                        className="button-primary" 
                        onClick={() => onPay(loan.id)}
                      >
                        💳 Pagar Préstamo
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Préstamos Pagados */}
          {paidLoans.length > 0 && (
            <div className="loan-section">
              <h3>✅ Préstamos Pagados</h3>
              <div className="loans-grid">
                {paidLoans.map(loan => {
                  const statusInfo = getStatusInfo(loan);
                  return (
                    <div className="card loan-card" key={loan.id}>
                      <div className="loan-header">
                        <h4>{loan.purpose || "Préstamo Personal"}</h4>
                        <span style={{ color: statusInfo.color, fontWeight: 'bold' }}>
                          {statusInfo.text}
                        </span>
                      </div>
                      <p><b>Monto:</b> ${loan.amount || loan.principal || 0}</p>
                      <p><b>Interés:</b> {loan.interestRate || loan.interest || 0}%</p>
                      <p><b>Pagado:</b> {formatDate(loan.date)}</p>
                      <div className="paid-badge">✅ Completado</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}