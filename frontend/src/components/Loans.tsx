import React, { useState } from "react";
import { createLoan, getLoan, payLoan } from "./soroban";

export default function Loans() {
  const [loanId, setLoanId] = useState<number | null>(null);
  const [loanInfo, setLoanInfo] = useState<any>(null);

  const handleCreate = async () => {
    const id = Math.floor(Math.random() * 10000);
    setLoanId(id);

    await createLoan("STUDENT", 100, 5);
    setLoanInfo({ id, principal: 100, interest: 5, paid: false });
  };

  const handlePay = async () => {
    if (!loanId) return;
    await payLoan(loanId);
    setLoanInfo({ ...loanInfo, paid: true });
  };

  return (
    <div className="dashboard">
      <h1>Panel de Préstamos</h1>

      <div className="loan-card">
        <h2>Solicitar Préstamo</h2>
        <button onClick={handleCreate}>Crear Préstamo</button>
      </div>

      {loanInfo && (
        <div className="loan-card">
          <h2>Información del Préstamo</h2>
          <p><b>ID:</b> {loanInfo.id}</p>
          <p><b>Monto:</b> ${loanInfo.principal}</p>
          <p><b>Interés:</b> {loanInfo.interest}%</p>
          <p><b>Estado:</b> {loanInfo.paid ? "Pagado" : "Pendiente"}</p>

          {!loanInfo.paid && (
            <button onClick={handlePay}>Pagar Préstamo</button>
          )}
        </div>
      )}
    </div>
  );
}
