import React from "react";

interface MyLoansProps {
  loans: any[];
  onPay: (id: string) => void;
}

export default function MyLoans({ loans, onPay }: MyLoansProps) {
  return (
    <div className="section">
      <h2 className="section-title">Mis Préstamos</h2>
      {loans.length === 0 ? (
        <p>No tienes préstamos activos.</p>
      ) : (
        loans.map(loan => (
          <div className="card" key={loan.id}>
            <p><b>ID:</b> {loan.id}</p>
            <p><b>Monto:</b> ${loan.amount || loan.principal}</p>
            <p><b>Interés:</b> {loan.interestRate || loan.interest}%</p>
            <p><b>Fecha:</b> {loan.date instanceof Date ? loan.date.toLocaleDateString() : loan.date}</p>
            <p><b>Estado:</b> {loan.paid ? "Pagado" : "Pendiente"}</p>
            {!loan.paid && (
              <button className="button-primary" onClick={() => onPay(loan.id)}>Pagar</button>
            )}
          </div>
        ))
      )}
    </div>
  );
}