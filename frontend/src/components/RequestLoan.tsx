import React, { useState } from "react";
interface RequestLoanProps {
  onNewLoan: (loan: any) => void;
}
export default function RequestLoan({ onNewLoan }: { onNewLoan: (loan: any) => void }) {
  const [amount, setAmount] = useState<number>(1000);
  const [interest, setInterest] = useState<number>(5);
  const [success, setSuccess] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const loan = {
      id: Math.floor(Math.random() * 100000),
      principal: amount,
      interest,
      paid: false,
      date: new Date().toLocaleDateString(),
    };
    onNewLoan(loan);
    setAmount(1000);
    setInterest(5);
    setSuccess("¡Préstamo realizado con éxito!");
    setTimeout(() => setSuccess(""), 3000); // Oculta el mensaje después de 3 segundos
  };

  return (
    <div className="section">
      <h2 className="section-title">Solicitar Préstamo</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label className="input-label">Monto</label>
          <input type="number" value={amount} min={500} max={50000} onChange={e => setAmount(Number(e.target.value))} required />
        </div>
        <div className="input-group">
          <label className="input-label">Interés (%)</label>
          <input type="number" value={interest} min={1} max={20} onChange={e => setInterest(Number(e.target.value))} required />
        </div>
        <button className="button-primary" type="submit">Solicitar</button>
      </form>
      {success && <p style={{ color: "green", marginTop: "16px" }}>{success}</p>}
    </div>
  );
}