import React, { useState } from "react";

interface ProfileProps {
  username: string;
  wallet: any;
  name?: string;
  lastname?: string;
  email?: string;
  phone?: string;
  career?: string;
  status?: string;
  onUpdate?: (updatedProfile: any) => void; // Nueva prop opcional
}

export default function Profile({ 
  username, 
  wallet, 
  name, 
  lastname,
  email, 
  phone, 
  career,
  status,
  onUpdate 
}: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState({
    name: name || '',
    lastname: lastname || '',
    email: email || '',
    phone: phone || '',
    career: career || ''
  });

  const handleSave = () => {
    if (onUpdate) {
      onUpdate(editedProfile);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile({
      name: name || '',
      lastname: lastname || '',
      email: email || '',
      phone: phone || '',
      career: career || ''
    });
    setIsEditing(false);
  };

  const handleChange = (field: string, value: string) => {
    setEditedProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getStatusColor = (status: string = 'active') => {
    switch (status.toLowerCase()) {
      case 'active': return '#00ff88';
      case 'inactive': return '#ff4444';
      case 'pending': return '#ffaa00';
      default: return '#00aaff';
    }
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">Perfil del Usuario</h2>
        {onUpdate && (
          <button 
            className="button-primary"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? '❌ Cancelar' : '✏️ Editar Perfil'}
          </button>
        )}
      </div>
      
      <div className="card profile-card">
        {/* Información Básica */}
        <div className="profile-header">
          <div className="profile-avatar">
            {username?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="profile-info">
            <h3>
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Nombre"
                  className="profile-input"
                />
              ) : (
                name || 'Nombre no especificado'
              )}
              {' '}
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.lastname}
                  onChange={(e) => handleChange('lastname', e.target.value)}
                  placeholder="Apellidos"
                  className="profile-input"
                />
              ) : (
                lastname || ''
              )}
            </h3>
            <p>@{username}</p>
            <span 
              className="status-badge"
              style={{ backgroundColor: getStatusColor(status) }}
            >
              {status || 'Activo'}
            </span>
          </div>
        </div>

        {/* Información de Contacto */}
        <div className="profile-section">
          <h4>📧 Información de Contacto</h4>
          <div className="profile-details">
            <div className="detail-row">
              <span className="detail-label">Email:</span>
              {isEditing ? (
                <input
                  type="email"
                  value={editedProfile.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="profile-input"
                />
              ) : (
                <span className="detail-value">{email || 'No especificado'}</span>
              )}
            </div>
            
            <div className="detail-row">
              <span className="detail-label">Teléfono:</span>
              {isEditing ? (
                <input
                  type="tel"
                  value={editedProfile.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="profile-input"
                />
              ) : (
                <span className="detail-value">{phone || 'No especificado'}</span>
              )}
            </div>
          </div>
        </div>

        {/* Información Académica */}
        <div className="profile-section">
          <h4>🎓 Información Académica</h4>
          <div className="profile-details">
            <div className="detail-row">
              <span className="detail-label">Carrera:</span>
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.career}
                  onChange={(e) => handleChange('career', e.target.value)}
                  className="profile-input"
                />
              ) : (
                <span className="detail-value">{career || 'No especificada'}</span>
              )}
            </div>
          </div>
        </div>

        {/* Información de Wallet */}
        <div className="profile-section">
          <h4>🔗 Información de Wallet</h4>
          <div className="profile-details">
            <div className="detail-row">
              <span className="detail-label">Estado:</span>
              <span className="detail-value">
                {wallet ? '✅ Conectada' : '❌ No conectada'}
              </span>
            </div>
            {wallet?.publicKey && (
              <div className="detail-row">
                <span className="detail-label">Dirección:</span>
                <span className="detail-value wallet-address">
                  {wallet.publicKey.substring(0, 20)}...
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Botones de Acción */}
        {isEditing && onUpdate && (
          <div className="profile-actions">
            <button className="button-primary" onClick={handleSave}>
              💾 Guardar Cambios
            </button>
            <button className="button-secondary" onClick={handleCancel}>
              ❌ Cancelar
            </button>
          </div>
        )}
      </div>

      {/* Estadísticas del Usuario */}
      <div className="profile-stats">
        <h3>📊 Estadísticas</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">2</span>
            <span className="stat-label">Préstamos Activos</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">$1,700</span>
            <span className="stat-label">Total Solicitado</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">3</span>
            <span className="stat-label">Pagos Realizados</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">2024</span>
            <span className="stat-label">Miembro desde</span>
          </div>
        </div>
      </div>
    </div>
  );
}