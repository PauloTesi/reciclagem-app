# Reciclagem App - Gestão de Reciclagem com Angular + Firebase (Custo Zero)

Aplicação responsiva para empresa de reciclagem: registrar pesagens (compra/venda), CRUD materiais/usuários, relatórios semanais/mensais/anuais com gráficos, auth Google, scanner Bluetooth para balanças.

## Funcionalidades
- **Transações**: Pesar/registre materiais (Plástico R$2/kg, etc.) com tipos (compra/venda).
- **Usuários**: 2 perfis (Admin: CRUD full; Operador: só transações).
- **Relatórios**: Dashboard com pie chart (por material) + bar (peso/valor total).
- **Responsive**: Mobile/tablet/desktop.
- **Infra**: Firebase serverless (Firestore NoSQL, Functions Java, Hosting) – US$ 0 para 100 usuários.

## Setup Local
1. `npm i -g firebase-tools && firebase login`
2. `firebase init` (Firestore + Functions Java + Hosting)
3. Frontend: `cd frontend && npm i && ng serve` (localhost:4200)
4. Backend: `cd functions && mvn clean package`
5. Teste full: `firebase emulators:start`

## Deploy
```bash
cd frontend && ng build && cd ..
firebase deploy