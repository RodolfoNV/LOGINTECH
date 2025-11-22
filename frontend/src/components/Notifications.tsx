import React, { useState, useEffect } from 'react';

interface Notification {
  id: string;
  type: 'warning' | 'info' | 'success' | 'error';
  title: string;
  message: string;
  date: Date;
  read: boolean;
}

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showPanel, setShowPanel] = useState(false);

  useEffect(() => {
    // Simular notificaciones
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'warning',
        title: 'Pago Próximo',
        message: 'Tu préstamo #001 vence en 3 días',
        date: new Date(),
        read: false
      },
      {
        id: '2',
        type: 'success',
        title: 'Pago Confirmado',
        message: 'El pago de $500 fue procesado exitosamente',
        date: new Date(Date.now() - 86400000),
        read: true
      }
    ];
    setNotifications(mockNotifications);
  }, []);

  const markAsRead = (id: string) => {
    setNotifications(notifs => 
      notifs.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="notifications-container">
      <button 
        className="notification-bell" 
        onClick={() => setShowPanel(!showPanel)}
      >
        🔔 {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
      </button>

      {showPanel && (
        <div className="notifications-panel">
          <div className="panel-header">
            <h3>Notificaciones</h3>
            <button onClick={() => setShowPanel(false)}>✕</button>
          </div>
          
          <div className="notifications-list">
            {notifications.map(notification => (
              <div 
                key={notification.id} 
                className={`notification-item ${notification.type} ${!notification.read ? 'unread' : ''}`}
                onClick={() => markAsRead(notification.id)}
              >
                <div className="notification-icon">
                  {notification.type === 'warning' && '⚠️'}
                  {notification.type === 'success' && '✅'}
                  {notification.type === 'info' && 'ℹ️'}
                  {notification.type === 'error' && '❌'}
                </div>
                <div className="notification-content">
                  <strong>{notification.title}</strong>
                  <p>{notification.message}</p>
                  <small>{notification.date.toLocaleDateString()}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}