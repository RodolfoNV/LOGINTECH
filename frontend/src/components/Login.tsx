import React, { useState, useEffect } from "react";
import { generateWallet } from './walletLocal';
import { BiometricService } from './BiometricService';
import './login.css'; // Asegúrate de tener este archivo

export default function Login({ onLogin }: { onLogin: (username: string, wallet: any) => void }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState<"login" | "register" | null>(null);
    const [authMethod, setAuthMethod] = useState<"biometric" | "password" | null>(null);
    const [isBiometricSupported, setIsBiometricSupported] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [activeAuth, setActiveAuth] = useState<"biometric" | "password" | "qr">("password");

    useEffect(() => {
        checkBiometricSupport();
    }, []);

    const checkBiometricSupport = async () => {
        try {
            const supported = await BiometricService.isSupported();
            const platformAvailable = await BiometricService.isPlatformAuthenticatorAvailable();
            setIsBiometricSupported(supported && platformAvailable);
        } catch {
            setIsBiometricSupported(false);
        }
    };

    const handleBiometricLogin = async () => {
        if (!username.trim()) {
            setError("Ingresa tu usuario.");
            return;
        }

        setIsLoading(true);
        setError("");
        
        try {
            const hasCredentials = await BiometricService.hasBiometricCredentials(username);
            
            if (!hasCredentials) {
                setError("No tienes huella registrada. Regístrate primero.");
                setIsLoading(false);
                return;
            }

            setShowModal(true);
            setModalType("login");
            setAuthMethod("biometric");

            const isAuthenticated = await BiometricService.authenticateBiometric(username);
            
            if (isAuthenticated) {
                const wallet = generateWallet();
                setShowModal(false);
                setError("");
                onLogin(username, wallet);
            } else {
                setError("Autenticación biométrica fallida.");
            }
        } catch (error: any) {
            setError(`Error en autenticación: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    const handleBiometricRegister = async () => {
        if (!username.trim()) {
            setError("Ingresa tu usuario.");
            return;
        }

        setIsLoading(true);
        setError("");
        setShowModal(true);
        setModalType("register");
        setAuthMethod("biometric");

        try {
            const isRegistered = await BiometricService.registerBiometric(username);
            
            if (isRegistered) {
                const wallet = generateWallet();
                setShowModal(false);
                setError("");
                onLogin(username, wallet);
            } else {
                setError("Registro biométrico fallido.");
            }
        } catch (error: any) {
            setError(`Error en registro: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    const handlePasswordLogin = () => {
        if (!username.trim()) {
            setError("Ingresa tu usuario.");
            return;
        }
        setShowModal(true);
        setModalType("login");
        setAuthMethod("password");
    };

    const handlePasswordAuth = () => {
        if (!password.trim()) {
            setError("Ingresa tu contraseña.");
            return;
        }
        
        setIsLoading(true);
        // Simular validación de contraseña
        setTimeout(() => {
            const wallet = generateWallet();
            setShowModal(false);
            setError("");
            setPassword("");
            setIsLoading(false);
            onLogin(username, wallet);
        }, 1000);
    };

    const handleQRAuth = () => {
        if (!username.trim()) {
            setError("Ingresa tu usuario.");
            return;
        }
        
        setIsLoading(true);
        // Simular autenticación QR
        setTimeout(() => {
            const wallet = generateWallet();
            setError("");
            setIsLoading(false);
            onLogin(username, wallet);
        }, 1500);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setPassword("");
        setIsLoading(false);
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>Iniciar Sesión</h1>
                    <p>Stellar DApp - Sistema de Préstamos</p>
                </div>

                <div className="auth-tabs">
                    <button 
                        className={`tab-button ${activeAuth === 'password' ? 'active' : ''}`}
                        onClick={() => setActiveAuth('password')}
                    >
                        Contraseña
                    </button>
                    <button 
                        className={`tab-button ${activeAuth === 'biometric' ? 'active' : ''}`}
                        onClick={() => setActiveAuth('biometric')}
                        disabled={!isBiometricSupported}
                    >
                        Huella
                    </button>
                    <button 
                        className={`tab-button ${activeAuth === 'qr' ? 'active' : ''}`}
                        onClick={() => setActiveAuth('qr')}
                    >
                        QR
                    </button>
                </div>

                <div className="auth-content">
                    <div className="input-group">
                        <label htmlFor="username">Usuario</label>
                        <input
                            type="text"
                            id="username"
                            placeholder="Ingresa tu usuario"
                            value={username}
                            onChange={e => { setUsername(e.target.value); setError(""); }}
                            className={error && !username ? 'input-error' : ''}
                        />
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    {activeAuth === 'password' && (
                        <button 
                            className="auth-button primary"
                            onClick={handlePasswordLogin}
                            disabled={isLoading || !username.trim()}
                        >
                            {isLoading ? "Verificando..." : "Iniciar con Contraseña"}
                        </button>
                    )}

                    {activeAuth === 'biometric' && isBiometricSupported && (
                        <div className="biometric-buttons">
                            <button 
                                className="auth-button primary"
                                onClick={handleBiometricLogin}
                                disabled={isLoading || !username.trim()}
                            >
                                {isLoading ? "Procesando..." : "Iniciar con Huella"}
                            </button>
                            <button 
                                className="auth-button secondary"
                                onClick={handleBiometricRegister}
                                disabled={isLoading || !username.trim()}
                            >
                                {isLoading ? "Registrando..." : "Registrar Huella"}
                            </button>
                        </div>
                    )}

                    {activeAuth === 'qr' && (
                        <button 
                            className="auth-button primary qr-button"
                            onClick={handleQRAuth}
                            disabled={isLoading || !username.trim()}
                        >
                            {isLoading ? "Generando QR..." : "Escanear Código QR"}
                        </button>
                    )}

                    {activeAuth === 'biometric' && !isBiometricSupported && (
                        <div className="warning-message">
                            ⚠️ La autenticación biométrica no está disponible en este dispositivo
                        </div>
                    )}
                </div>

                <div className="login-footer">
                    <p>¿Problemas para acceder? <a href="#support">Contactar soporte</a></p>
                </div>
            </div>

            {/* Modal de autenticación */}
            {showModal && (
                <div className="modal-backdrop">
                    <div className="modal">
                        {authMethod === "biometric" ? (
                            <>
                                <h2>
                                    {modalType === "login" 
                                        ? "Verificación de Huella Digital" 
                                        : "Registro de Huella Digital"}
                                </h2>
                                <p>
                                    {modalType === "login"
                                        ? "Por favor, toca el sensor de huella digital en tu dispositivo..."
                                        : "Registra tu huella digital cuando el navegador lo solicite..."}
                                </p>
                                <div className="biometric-animation">
                                    <div className="fingerprint-scanner">
                                        <div className="fingerprint"></div>
                                    </div>
                                </div>
                                <p className="modal-help">
                                    {modalType === "login" 
                                        ? "Escanea tu huella para autenticarte"
                                        : "Sigue las instrucciones de tu dispositivo para registrar tu huella"}
                                </p>
                                {isLoading && (
                                    <div className="loading-spinner">Procesando...</div>
                                )}
                            </>
                        ) : (
                            <>
                                <h2>Ingresa tu Contraseña</h2>
                                <div className="input-group">
                                    <input
                                        type="password"
                                        placeholder="Contraseña"
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        className="modal-input"
                                        onKeyPress={(e) => e.key === 'Enter' && handlePasswordAuth()}
                                    />
                                </div>
                                <button 
                                    className="auth-button primary" 
                                    onClick={handlePasswordAuth}
                                    disabled={isLoading || !password.trim()}
                                >
                                    {isLoading ? "Verificando..." : "Iniciar Sesión"}
                                </button>
                            </>
                        )}
                        <button 
                            className="auth-button secondary" 
                            onClick={handleCloseModal}
                            disabled={isLoading}
                        >
                            Cancelar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}