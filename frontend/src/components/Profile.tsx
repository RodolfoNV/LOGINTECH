import React from "react";

interface ProfileProps {
  username: string;
  wallet: any;
  name?: string;
  lastname?: string;
  email?: string;
  phone?: string;
  career?: string;
  status?: string;
}

export default function Profile({ 
  username, 
  wallet, 
  name, 
  lastname,
  email, 
  phone, 
  career 
}: ProfileProps)
{
  return (
    <div className="section">
      <h2 className="section-title">Perfil del Usuario</h2>
      <div className="card">
        <p><b>Nombre:</b> {name}</p>
        <p><b>Apellidos:</b> {lastname}</p>
        <p><b>Usuario:</b> {username}</p>
        <p><b>Email:</b> {email}</p>
        <p><b>Teléfono:</b> {phone}</p>
        <p><b>Carrera:</b> {career}</p>
        <p><b>Wallet pública:</b> <span style={{ color: "#00eaff" }}>{wallet?.publicKey}</span></p>
        <p><b>Estado:</b> {status}</p>
      </div>
    </div>
  );
}