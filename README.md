# LoginTech

Proyecto: LoginTech — plataforma educativa con autenticación descentralizada + micropréstamos on-chain (Soroban).

## Estructura
- contracts/: contrato Soroban en Rust
- frontend/: React + TypeScript
- scripts/: utilidades build/deploy

## Pasos rápidos
1. Instala Rust + target wasm32 and soroban toolchain.
2. Compila contrato:
   - `cd contracts/logintech-contract`
   - `cargo build --release --target wasm32-unknown-unknown`
3. Despliega usando `soroban-cli`:
   - `soroban contract deploy --wasm target/wasm32-unknown-unknown/release/logintech_contract.wasm --network testnet`
4. Ajusta `frontend/src/services/soroban.ts` con el `CONTRACT_ID` obtenido al desplegar.
5. Configura e integra la wallet Soroban en `frontend/src/services/walletAdapter.ts`.
6. Ejecuta frontend:
   - `cd frontend`
   - `npm install`
   - `npm run dev`

## Notas
- El contrato aquí es un *registro* de préstamos. Si quieres transferir tokens reales (ej. USDC), hay que integrar el estándar token Soroban dentro de las funciones `create_loan` y `pay`.
- Revisa versiones de `soroban-sdk` y APIs de wallets antes de desplegar en mainnet.
