// components/walletLocal.ts
export function generateWallet() {
    return {
        publicKey: 'G' + Array(55).fill(0).map(() => 
            'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(Math.random() * 36)]
        ).join(''),
        secret: 'S' + Array(55).fill(0).map(() => 
            'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(Math.random() * 36)]
        ).join(''),
    };
}