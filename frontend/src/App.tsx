import React, { useState, useEffect } from "react";
import "./components/login.css";
import "./components/dashboard.css";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import RequestLoan from "./components/RequestLoan";
import MyLoans from "./components/MyLoans";
import Profile from "./components/Profile";
import Receipts from "./components/Receipts";
import LoanSimulator from "./components/LoanSimulator";
import ReferralSystem from "./components/ReferralSystem";
import Support from "./components/Support";

// Declaración global para Freighter
declare global {
  interface Window {
    freighterApi?: any;
  }
}

// Interfaces para tipado
interface Loan {
  id: string;
  purpose: string;
  amount: number;
  date: Date;
  dueDate: Date;
  interestRate: number;
  status: "active" | "paid" | "overdue";
  paid: boolean;
  remaining: number;
}

interface Transaction {
  id: string;
  type: "loan" | "payment" | "fee" | "bonus";
  amount: number;
  date: Date;
  description: string;
  status: "completed" | "pending" | "failed";
}

interface Notification {
  id: string;
  type: "warning" | "info" | "success" | "error";
  title: string;
  message: string;
  date: Date;
  read: boolean;
}

interface Receipt {
  id: string;
  loanId: string;
  amount: number;
  date: Date;
  type: string;
  description: string;
}

interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  studentId: string;
  career: string;
}

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [wallet, setWallet] = useState<any>(null);
  const [section, setSection] = useState("home");
  const [loans, setLoans] = useState<Loan[]>([]);
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    fullName: "",
    email: "",
    phone: "",
    studentId: "",
    career: ""
  });

  // Cargar datos iniciales
  useEffect(() => {
    if (loggedIn) {
      loadInitialData();
    }
  }, [loggedIn]);

  const loadInitialData = () => {
    // Datos de ejemplo para préstamos
    const sampleLoans: Loan[] = [
      {
        id: "1",
        purpose: "Libros y Materiales",
        amount: 500,
        date: new Date('2024-01-15'),
        dueDate: new Date('2024-06-15'),
        interestRate: 5,
        status: "active",
        paid: false,
        remaining: 500
      },
      {
        id: "2", 
        purpose: "Matrícula Semestral",
        amount: 1200,
        date: new Date('2024-02-01'),
        dueDate: new Date('2024-07-01'),
        interestRate: 4.5,
        status: "active",
        paid: false,
        remaining: 1200
      }
    ];

    // Transacciones de ejemplo
    const sampleTransactions: Transaction[] = [
      {
        id: "t1",
        type: "loan",
        amount: 500,
        date: new Date('2024-01-15'),
        description: "Préstamo aprobado - Libros y Materiales",
        status: "completed"
      },
      {
        id: "t2",
        type: "loan", 
        amount: 1200,
        date: new Date('2024-02-01'),
        description: "Préstamo aprobado - Matrícula Semestral",
        status: "completed"
      },
      {
        id: "t3",
        type: "payment",
        amount: 100,
        date: new Date('2024-03-01'),
        description: "Pago parcial - Préstamo #001",
        status: "completed"
      }
    ];

    // Notificaciones de ejemplo
    const sampleNotifications: Notification[] = [
      {
        id: "n1",
        type: "warning",
        title: "Pago Próximo",
        message: "Tu préstamo #001 vence en 3 días",
        date: new Date(),
        read: false
      },
      {
        id: "n2", 
        type: "success",
        title: "Préstamo Aprobado",
        message: "Tu solicitud de $1,000 fue aprobada",
        date: new Date(Date.now() - 86400000),
        read: false
      },
      {
        id: "n3",
        type: "info",
        title: "Nuevo Beneficio",
        message: "Tasa de interés reducida para este mes",
        date: new Date(Date.now() - 172800000),
        read: true
      }
    ];

    setLoans(sampleLoans);
    setTransactions(sampleTransactions);
    setNotifications(sampleNotifications);

    // Generar comprobantes basados en préstamos
    const generatedReceipts: Receipt[] = sampleLoans.map(loan => ({
      id: `r${loan.id}`,
      loanId: loan.id,
      amount: loan.amount,
      date: loan.date,
      type: "loan_disbursement",
      description: `Desembolso préstamo - ${loan.purpose}`
    }));
    setReceipts(generatedReceipts);

    // Perfil de usuario de ejemplo
    setUserProfile({
      fullName: "Juan Pérez García",
      email: "juan.perez@ittlaxiaco.edu.mx",
      phone: "+52 123 456 7890",
      studentId: "2021001",
      career: "Ingeniería en Sistemas Computacionales"
    });
  };

  const handleLogin = (user: string, walletObj: any) => {
    setUsername(user);
    setWallet(walletObj);
    setLoggedIn(true);
    
    // Actualizar perfil con nombre de usuario si no hay nombre completo
    setUserProfile(prev => ({
      ...prev,
      fullName: prev.fullName || user
    }));
  };

  const handleNewLoan = (loanData: any) => {
    const newLoan: Loan = {
      id: Date.now().toString(),
      purpose: loanData.purpose || "Préstamo personal",
      amount: loanData.amount || 0,
      date: new Date(),
      dueDate: new Date(Date.now() + 15552000000), // 6 meses después
      interestRate: loanData.interestRate || 5,
      status: "active",
      paid: false,
      remaining: loanData.amount || 0
    };

    setLoans(prev => [...prev, newLoan]);
    
    // Agregar transacción
    const newTransaction: Transaction = {
      id: `t${Date.now()}`,
      type: "loan",
      amount: loanData.amount || 0,
      date: new Date(),
      description: `Préstamo aprobado - ${loanData.purpose || "Préstamo personal"}`,
      status: "completed"
    };
    setTransactions(prev => [newTransaction, ...prev]);

    // Agregar comprobante
    const newReceipt: Receipt = {
      id: `r${Date.now()}`,
      loanId: newLoan.id,
      amount: loanData.amount || 0,
      date: new Date(),
      type: "loan_disbursement",
      description: `Desembolso préstamo - ${loanData.purpose || "Préstamo personal"}`
    };
    setReceipts(prev => [...prev, newReceipt]);

    // Agregar notificación
    const newNotification: Notification = {
      id: `n${Date.now()}`,
      type: "success",
      title: "Préstamo Aprobado",
      message: `Tu préstamo de $${loanData.amount || 0} para ${loanData.purpose || "Préstamo personal"} fue aprobado`,
      date: new Date(),
      read: false
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const handleLoanPayment = (loanId: string) => {
    const loan = loans.find(l => l.id === loanId);
    if (!loan) return;

    const paymentAmount = loan.remaining;

    setLoans(prev => 
      prev.map(loan => 
        loan.id === loanId 
          ? { 
              ...loan, 
              remaining: 0,
              paid: true,
              status: "paid"
            } 
          : loan
      )
    );

    // Agregar transacción de pago
    const paymentTransaction: Transaction = {
      id: `t${Date.now()}`,
      type: "payment",
      amount: paymentAmount,
      date: new Date(),
      description: `Pago completo - Préstamo ${loanId}`,
      status: "completed"
    };
    setTransactions(prev => [paymentTransaction, ...prev]);

    // Agregar comprobante de pago
    const paymentReceipt: Receipt = {
      id: `r${Date.now()}`,
      loanId: loanId,
      amount: paymentAmount,
      date: new Date(),
      type: "payment",
      description: `Pago completo - Préstamo ${loanId}`
    };
    setReceipts(prev => [...prev, paymentReceipt]);

    // Notificación de pago exitoso
    const paymentNotification: Notification = {
      id: `n${Date.now()}`,
      type: "success",
      title: "Pago Exitoso",
      message: `Pago de $${paymentAmount} realizado correctamente`,
      date: new Date(),
      read: false
    };
    setNotifications(prev => [paymentNotification, ...prev]);
  };

  const handleMarkNotificationAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === notificationId 
          ? { ...notification, read: true } 
          : notification
      )
    );
  };

  const handleClearAllNotifications = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const handleUpdateProfile = (updatedProfile: any) => {
    setUserProfile(updatedProfile);
    
    // Notificación de perfil actualizado
    const profileNotification: Notification = {
      id: `n${Date.now()}`,
      type: "success",
      title: "Perfil Actualizado",
      message: "Tu información personal fue actualizada correctamente",
      date: new Date(),
      read: false
    };
    setNotifications(prev => [profileNotification, ...prev]);
  };

  const handleWalletConnection = (walletData: any) => {
    setWallet(walletData);
    
    // Notificación de wallet conectada
    const walletNotification: Notification = {
      id: `n${Date.now()}`,
      type: "success",
      title: "Wallet Conectada",
      message: "Tu wallet Stellar fue conectada exitosamente",
      date: new Date(),
      read: false
    };
    setNotifications(prev => [walletNotification, ...prev]);
  };

  // Si no está loggeado, mostrar Login
  if (!loggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  // Renderizar aplicación principal
  return (
    <div className="app">
      {section === "home" ? (
        <Dashboard 
          user={{ 
            username, 
            password: '', 
            wallet 
          }} 
          logout={() => setLoggedIn(false)}
          loans={loans}
          onSectionChange={setSection}
        />
      ) : (
        <div className="main-layout">
          {/* Sidebar de Navegación */}
          <aside className="sidebar">
            <div className="sidebar-header">
              <img src="/logo.png" alt="Logo" className="logo" />
              <h2>MiDapp Préstamos</h2>
              <div className="user-welcome">
                <div className="avatar">{username.charAt(0).toUpperCase()}</div>
                <span>Hola, {username}</span>
              </div>
            </div>
            
            <nav>
              <button 
                className={section === "home" ? "active" : ""} 
                onClick={() => setSection("home")}
              >
                🏠 Inicio
              </button>
              <button 
                className={section === "request" ? "active" : ""} 
                onClick={() => setSection("request")}
              >
                💸 Solicitar Préstamo
              </button>
              <button 
                className={section === "loans" ? "active" : ""} 
                onClick={() => setSection("loans")}
              >
                📄 Mis Préstamos
              </button>
              <button 
                className={section === "receipts" ? "active" : ""} 
                onClick={() => setSection("receipts")}
              >
                🧾 Comprobantes
              </button>
              <button 
                className={section === "simulator" ? "active" : ""} 
                onClick={() => setSection("simulator")}
              >
                📊 Simulador
              </button>
              <button 
                className={section === "referrals" ? "active" : ""} 
                onClick={() => setSection("referrals")}
              >
                🎁 Referidos
              </button>
              <button 
                className={section === "support" ? "active" : ""} 
                onClick={() => setSection("support")}
              >
                💬 Soporte
              </button>
              <button 
                className={section === "profile" ? "active" : ""} 
                onClick={() => setSection("profile")}
              >
                👤 Perfil
              </button>
            </nav>
            
            <div className="sidebar-footer">
              <div className="wallet-status">
                {wallet ? (
                  <div className="wallet-connected">
                    <span className="status-dot">●</span>
                    Wallet Conectada
                  </div>
                ) : (
                  <div className="wallet-disconnected">
                    Wallet No Conectada
                  </div>
                )}
              </div>
              <small>© 2025 MiDapp - ITT</small>
            </div>
          </aside>

          {/* Contenido Principal */}
          <div className="content">
            <header className="header">
              <div className="header-left">
                <span className="institution-name">
                  INSTITUTO TECNOLÓGICO DE TLAXIACO
                </span>
                <span className="current-section">
                  {section === "request" && "Solicitar Préstamo"}
                  {section === "loans" && "Mis Préstamos"} 
                  {section === "receipts" && "Comprobantes"}
                  {section === "simulator" && "Simulador de Préstamos"}
                  {section === "referrals" && "Programa de Referidos"}
                  {section === "support" && "Soporte y Ayuda"}
                  {section === "profile" && "Mi Perfil"}
                </span>
              </div>
              
              <div className="header-actions">
                <div className="user-info">
                  <img src="/user.png" alt="Usuario" className="user-avatar" />
                  <span>{username}</span>
                </div>
              </div>
            </header>

            <main>
              {/* Renderizar sección actual */}
              {section === "request" && (
                <RequestLoan 
                  onNewLoan={handleNewLoan}
                />
              )}
              
              {section === "loans" && (
                <MyLoans 
                  loans={loans} 
                  onPay={handleLoanPayment}
                />
              )}
              
              {section === "receipts" && (
                <Receipts 
                  receipts={receipts}
                />
              )}
              
              {section === "simulator" && (
                <LoanSimulator />
              )}
              
              {section === "referrals" && (
                <ReferralSystem />
              )}
              
              {section === "support" && (
                <Support />
              )}
              
              {section === "profile" && (
                <Profile 
                  username={username}
                  wallet={wallet}
                  name={userProfile.fullName}
                  email={userProfile.email}
                  phone={userProfile.phone}
                  career={userProfile.career}
                />
              )}
            </main>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;