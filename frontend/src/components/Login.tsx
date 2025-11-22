import React, { useState, useEffect } from "react";
import { generateWallet } from './walletLocal';
import { BiometricService } from './BiometricService';

export default function Login({ onLogin }: { onLogin: (username: string, wallet: any) => void }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState<"login" | "register" | null>(null);
    const [authMethod, setAuthMethod] = useState<"biometric" | "password" | null>(null);
    const [isBiometricSupported, setIsBiometricSupported] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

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
        if (!username) {
            setError("Ingresa tu usuario.");
            return;
        }

        setIsLoading(true);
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
        if (!username) {
            setError("Ingresa tu usuario.");
            return;
        }

        setShowModal(true);
        setModalType("register");
        setAuthMethod("biometric");

        setIsLoading(true);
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
        if (!username) {
            setError("Ingresa tu usuario.");
            return;
        }
        setShowModal(true);
        setModalType("login");
        setAuthMethod("password");
    };

    const handlePasswordAuth = () => {
        if (!password) {
            setError("Ingresa tu contraseña.");
            return;
        }
        
        const wallet = generateWallet();
        setShowModal(false);
        setError("");
        setPassword("");
        onLogin(username, wallet);
    };

    return (
        <div className="login-container">
            <h1>Iniciar Sesión - Stellar DApp</h1>
            <input
                type="text"
                placeholder="Usuario"
                value={username}
                onChange={e => { setUsername(e.target.value); setError(""); }}
            />
            {error && <p style={{ color: "red" }}>{error}</p>}
            
            <div className="auth-buttons">
                {isBiometricSupported && (
                    <>
                        <button 
                            className="button-primary biometric-btn" 
                            onClick={handleBiometricLogin}
                            disabled={isLoading}
                        >
                            {isLoading ? "Procesando..." : "Iniciar con Huella"}
                        </button>
                        <button 
                            className="button-secondary" 
                            onClick={handleBiometricRegister}
                            disabled={isLoading}
                        >
                            {isLoading ? "Registrando..." : "Registrar Huella"}
                        </button>
                    </>
                )}
                
                <button 
                    className="button-primary password-btn" 
                    onClick={handlePasswordLogin}
                    disabled={isLoading}
                >
                Contraseña
                </button>
            </div>

            {!isBiometricSupported && (
                <p style={{ color: 'orange', fontSize: '0.9rem' }}>
                    La autenticación biométrica no está disponible en este dispositivo
                </p>
            )}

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
                                <p style={{ fontSize: '0.9rem', color: '#888' }}>
                                    {modalType === "login" 
                                        ? "Escanea tu huella para autenticarte"
                                        : "Sigue las instrucciones de tu dispositivo para registrar tu huella"}
                                </p>
                            </>
                        ) : (
                            <>
                                <h2>Ingresa tu Contraseña</h2>
                                <input
                                    type="password"
                                    placeholder="Contraseña"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    className="modal-input"
                                    onKeyPress={(e) => e.key === 'Enter' && handlePasswordAuth()}
                                />
                                <button className="button-primary" onClick={handlePasswordAuth}>
                                    Iniciar Sesión
                                </button>
                            </>
                        )}
                        <button className="button-secondary" onClick={() => {
                            setShowModal(false);
                            setPassword("");
                            setIsLoading(false);
                        }}>
                            Cancelar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}