import React, { useState, useEffect } from "react";
import "./dashboard.css";

interface DashboardProps {
  user: {
    username: string;
    password: string;
    wallet?: any;
  };
  logout: () => void;
  loans: any[];
  onSectionChange: (section: string) => void;
}
export default function Dashboard({ user, logout, loans, onSectionChange }: DashboardProps) {
  const [wallet, setWallet] = useState<string | null>(null);
  const [balance, setBalance] = useState<string>("0");
  const [activeTab, setActiveTab] = useState("overview");
  const [notifications, setNotifications] = useState<any[]>([]);

  // Calcular métricas
  const totalLoans = loans.length;
  const activeLoans = loans.filter(loan => !loan.paid).length;
  const totalAmount = loans.reduce((sum, loan) => sum + loan.amount, 0);
  const paidAmount = loans.filter(loan => loan.paid)
                         .reduce((sum, loan) => sum + loan.amount, 0);
  const pendingAmount = totalAmount - paidAmount;

  useEffect(() => {
    // Simular notificaciones
    setNotifications([
      {
        id: 1,
        type: 'warning',
        title: 'Pago Próximo',
        message: 'Tu préstamo #001 vence en 3 días',
        time: '2 horas ago',
        unread: true
      },
      {
        id: 2,
        type: 'success',
        title: 'Préstamo Aprobado',
        message: 'Tu solicitud de $1,000 fue aprobada',
        time: '1 día ago',
        unread: true
      }
    ]);
  }, []);

  async function connectWallet() {
    if (!window.freighterApi) {
      alert("No tienes Freighter instalado");
      return;
    }

    try {
      const pubKey = await window.freighterApi.getPublicKey();
      setWallet(pubKey);

      setBalance("1,250.75");
    } catch (error) {
      console.error("Error connecting wallet:", error);
      alert("Error al conectar la wallet");
    }
  }

  const markNotificationAsRead = (id: number) => {
    setNotifications(notifs => 
      notifs.map(n => n.id === id ? { ...n, unread: false } : n)
    );
  };

  const unreadNotifications = notifications.filter(n => n.unread).length;

  return (
    <div className="dash-container">
      {/* Sidebar Mejorado */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>🚀 MiDapp Préstamos</h2>
          <div className="user-welcome">
            <div className="avatar">{user.username.charAt(0).toUpperCase()}</div>
            <span>Hola, {user.username}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            📊 Resumen
          </button>
          <button 
            className="nav-item"
            onClick={() => onSectionChange("request")}
          >
            💸 Solicitar Préstamo
          </button>
          <button 
            className="nav-item"
            onClick={() => onSectionChange("loans")}
          >
            📄 Mis Préstamos
          </button>
          <button 
            className="nav-item"
            onClick={() => onSectionChange("receipts")}
          >
            🧾 Comprobantes
          </button>
          <button 
            className="nav-item"
            onClick={() => onSectionChange("simulator")}
          >
            📈 Simulador
          </button>
          <button 
            className="nav-item"
            onClick={() => onSectionChange("profile")}
          >
            👤 Mi Perfil
          </button>
          
          <div className="nav-divider"></div>
          
          <button className="nav-item">
            🎁 Programa de Referidos
          </button>
          <button className="nav-item">
            💬 Soporte 24/7
          </button>
          <button className="nav-item">
            ⚙️ Configuración
          </button>
          
          <button className="nav-item logout" onClick={logout}>
            ❌ Cerrar Sesión
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="institution-badge">
            <strong>ITT</strong>
            <span>Tecnológico de Tlaxiaco</span>
          </div>
        </div>
      </aside>

      {/* Contenido Principal Mejorado */}
      <main className="dash-main">
        {/* Header con Notificaciones */}
        <header className="dash-header">
          <div className="header-title">
            <h1>Dashboard de Préstamos</h1>
            <p>Gestiona tus finanzas estudiantiles de forma segura</p>
          </div>
          
          <div className="header-actions">
            <div className="notifications-dropdown">
              <button className="notification-btn">
                🔔 {unreadNotifications > 0 && (
                  <span className="notification-badge">{unreadNotifications}</span>
                )}
              </button>
              <div className="notifications-panel">
                <div className="notifications-header">
                  <h4>Notificaciones</h4>
                  <span className="clear-all">Limpiar</span>
                </div>
                {notifications.map(notification => (
                  <div 
                    key={notification.id} 
                    className={`notification-item ${notification.type} ${notification.unread ? 'unread' : ''}`}
                    onClick={() => markNotificationAsRead(notification.id)}
                  >
                    <div className="notification-icon">
                      {notification.type === 'warning' && '⚠️'}
                      {notification.type === 'success' && '✅'}
                    </div>
                    <div className="notification-content">
                      <strong>{notification.title}</strong>
                      <p>{notification.message}</p>
                      <span className="notification-time">{notification.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="wallet-status">
              {wallet ? (
                <div className="connected-wallet">
                  <span className="wallet-indicator">● Conectado</span>
                  <span className="wallet-balance">{balance} XLM</span>
                </div>
              ) : (
                <button className="connect-wallet-btn" onClick={connectWallet}>
                  🔗 Conectar Wallet
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Métricas Principales */}
        <section className="metrics-grid">
          <div className="metric-card primary">
            <div className="metric-icon">💰</div>
            <div className="metric-info">
              <h3>Total Solicitado</h3>
              <p className="metric-value">${totalAmount.toLocaleString()}</p>
              <span className="metric-label">Historial completo</span>
            </div>
          </div>
          
          <div className="metric-card warning">
            <div className="metric-icon">📊</div>
            <div className="metric-info">
              <h3>Préstamos Activos</h3>
              <p className="metric-value">{activeLoans}</p>
              <span className="metric-label">De {totalLoans} totales</span>
            </div>
          </div>
          
          <div className="metric-card success">
            <div className="metric-icon">✅</div>
            <div className="metric-info">
              <h3>Pagado Total</h3>
              <p className="metric-value">${paidAmount.toLocaleString()}</p>
              <span className="metric-label">Monto liquidado</span>
            </div>
          </div>
          
          <div className="metric-card danger">
            <div className="metric-icon">📅</div>
            <div className="metric-info">
              <h3>Por Vencer</h3>
              <p className="metric-value">
                {loans.filter(loan => !loan.paid && new Date(loan.dueDate) < new Date()).length}
              </p>
              <span className="metric-label">Próximos a vencer</span>
            </div>
          </div>
        </section>

        {/* Contenido según pestaña activa */}
        <section className="dashboard-content">
          {activeTab === "overview" && (
            <div className="overview-grid">
              {/* Widget de Préstamos Recientes */}
              <div className="widget recent-loans">
                <h3>📋 Préstamos Recientes</h3>
                <div className="loans-list">
                  {loans.slice(0, 3).map(loan => (
                    <div key={loan.id} className="loan-item">
                      <div className="loan-info">
                        <strong>{loan.purpose}</strong>
                        <span>${loan.amount}</span>
                      </div>
                      <div className="loan-status">
                        <span className={`status ${loan.paid ? 'paid' : 'pending'}`}>
                          {loan.paid ? 'Pagado' : 'Pendiente'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                {loans.length === 0 && (
                  <p className="no-data">No tienes préstamos registrados</p>
                )}
                <button 
                  className="view-all-btn"
                  onClick={() => onSectionChange("loans")}
                >
                  Ver todos los préstamos →
                </button>
              </div>

              {/* Widget de Acciones Rápidas */}
              <div className="widget quick-actions">
                <h3>🚀 Acciones Rápidas</h3>
                <div className="action-buttons">
                  <button 
                    className="action-btn primary"
                    onClick={() => onSectionChange("request")}
                  >
                    💸 Solicitar Préstamo
                  </button>
                  <button 
                    className="action-btn secondary"
                    onClick={() => onSectionChange("simulator")}
                  >
                    📊 Simular Préstamo
                  </button>
                  <button className="action-btn tertiary">
                    📱 Pagar Préstamo
                  </button>
                  <button className="action-btn quaternary">
                    📄 Descargar Estados
                  </button>
                </div>
              </div>

              {/* Widget de Estado de Wallet */}
              <div className="widget wallet-widget">
                <h3>🔗 Wallet Stellar</h3>
                {wallet ? (
                  <div className="wallet-connected">
                    <div className="wallet-address">
                      <strong>Dirección:</strong>
                      <code>{wallet.substring(0, 20)}...{wallet.substring(wallet.length - 10)}</code>
                    </div>
                    <div className="wallet-balance-display">
                      <strong>Balance:</strong>
                      <span className="balance-amount">{balance} XLM</span>
                    </div>
                    <div className="wallet-actions">
                      <button className="wallet-action-btn">📤 Enviar</button>
                      <button className="wallet-action-btn">📥 Recibir</button>
                      <button className="wallet-action-btn">🔄 Intercambiar</button>
                    </div>
                  </div>
                ) : (
                  <div className="wallet-disconnected">
                    <p>Conecta tu wallet Stellar para gestionar pagos</p>
                    <button className="connect-btn" onClick={connectWallet}>
                      🔗 Conectar Freighter
                    </button>
                  </div>
                )}
              </div>

              {/* Widget de Programa de Referidos */}
              <div className="widget referral-widget">
                <h3>🎁 Gana con Referidos</h3>
                <div className="referral-content">
                  <p>Invita amigos y gana $50 por cada préstamo aprobado</p>
                  <div className="referral-code">
                    <strong>Tu código:</strong>
                    <code>STUDENT-{user.username.toUpperCase()}</code>
                    <button className="copy-btn">📋</button>
                  </div>
                  <div className="referral-stats">
                    <div className="stat">
                      <span className="number">5</span>
                      <span className="label">Referidos</span>
                    </div>
                    <div className="stat">
                      <span className="number">$250</span>
                      <span className="label">Ganados</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}