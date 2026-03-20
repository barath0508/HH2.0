# 🌾 KISAN PAY

> **Farm-to-Market Financial Infrastructure** — A solar-powered, offline-first terminal that pays farmers in 90 seconds at the point of weighing, and turns every transaction into a credit score.

---

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)
![Solidity](https://img.shields.io/badge/Solidity-Polygon-8247E5?style=flat-square&logo=solidity&logoColor=white)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Flutter](https://img.shields.io/badge/Terminal-Flutter-02569B?style=flat-square&logo=flutter&logoColor=white)
![AWS](https://img.shields.io/badge/Cloud-AWS-FF9900?style=flat-square&logo=amazonaws&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/DB-PostgreSQL-336791?style=flat-square&logo=postgresql&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-00ffaa?style=flat-square)

---

## 📌 Overview

India's **146 million smallholder farmers** contribute 18% of national GDP — yet they are systematically excluded from the financial infrastructure built around their own produce.

**KISAN PAY** is a ruggedized, solar-powered terminal deployed at rural mandis (agricultural markets) that solves four interlocking crises simultaneously:

| Crisis | Scale | KISAN PAY Fix |
|---|---|---|
| 💸 Liquidity Trap | 15–30 day payment delay | Smart contract escrow — pay in 90 sec |
| 📶 Connectivity Barrier | 4G below 55% in rural India | Offline-first: LoRaWAN + SMS fallback |
| 🔍 Credit Invisibility | 80% farmers deemed unbankable | Kisan Score from agricultural transactions |
| 🌾 Post-Harvest Wastage | ₹92,651 Cr lost annually | e-WRS token enables crop pledge loans |

---

## ✨ Features

- **⚡ 90-Second Settlement** — IoT scale → biometric → smart contract → UPI payment, fully automated
- **📡 Hybrid Offline Ledger** — Processes transactions with zero internet; syncs when connectivity returns
- **🖐 Biometric-First Auth** — Fingerprint/iris via Aadhaar; no smartphone or literacy required
- **🔗 e-WRS on Blockchain** — Every transaction mints a transferable Electronic Warehouse Receipt on Polygon PoS
- **📊 Kisan Score** — Credit identity built purely from agricultural behavior; no CIBIL history needed
- **🛰 Three-Tier Connectivity** — 4G MQTT → LoRaWAN (15km) → SMS SMPP; zero data loss
- **🔐 HSM Security** — Every packet signed by tamper-proof hardware key; immutable blockchain audit trail
- **🌍 8 Regional Languages** — Voice prompt fallback; fully accessible to semi-literate users

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    HARDWARE LAYER                        │
│   IoT Scale (Modbus)  ·  Mantra MFS100  ·  HSM Chip    │
│         Solar Power   ·  ESC/POS Thermal Printer        │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                 EDGE PROCESSING UNIT                     │
│   Flutter UI  ·  SQLite  ·  PouchDB  ·  MessagePack     │
│        Aadhaar Offline Hash  ·  Smart Contract Trigger  │
└──────┬──────────────────┬──────────────────┬────────────┘
       │                  │                  │
   4G MQTT           LoRaWAN           SMS/SMPP
  (Primary)        (15km mesh)        (2G fallback)
       │                  │                  │
┌──────▼──────────────────▼──────────────────▼────────────┐
│                     CLOUD LAYER                          │
│  AWS IoT Core  ·  FastAPI  ·  PostgreSQL  ·  Lambda     │
│          CouchDB (sync)  ·  Polygon PoS (contracts)     │
└──────┬──────────────────┬──────────────────┬────────────┘
       │                  │                  │
   UPI/AEPS           e-WRS Token       Kisan Score
 (Farmer Pay)      (On-chain receipt)  (Credit identity)
```

---

## 🧱 Tech Stack

### Frontend & Hardware UI
| Component | Technology | Purpose |
|---|---|---|
| Terminal UI | **Flutter (Dart)** | Native ARM binary; 8 regional languages + voice |
| Admin Dashboard | **React.js + Tailwind CSS** | Real-time inventory; PWA for low-bandwidth |

### Backend & Logic
| Component | Technology | Purpose |
|---|---|---|
| API Layer | **Python / FastAPI** | Async business logic; ML credit scoring |
| Smart Contracts | **Solidity on Polygon PoS** | Escrow, e-WRS minting, loan disbursement |
| Offline Sync | **PouchDB / CouchDB** | Edge-to-cloud offline-first replication |

### Database & Infrastructure
| Component | Technology | Purpose |
|---|---|---|
| Financial Ledger | **PostgreSQL (AWS RDS)** | ACID-compliant; pgcrypto for PII encryption |
| Edge Storage | **SQLite** | Offline transaction queue on terminal |
| IoT Telemetry | **AWS Timestream** | Scale readings and sensor events |
| Cloud | **AWS IoT Core + Lambda + S3** | Fleet management, serverless processing |

### Communication & Hardware
| Component | Technology | Purpose |
|---|---|---|
| Primary Sync | **MQTT** | Low-overhead IoT messaging with QoS guarantees |
| Dark Zone Mesh | **LoRaWAN (865MHz)** | 15km range with no cellular infrastructure |
| Last Resort | **SMS / SMPP** | Base64-encoded packets over 2G |
| Biometrics | **Mantra MFS100 + UIDAI API** | Aadhaar fingerprint/iris authentication |
| Signing | **HSM Chip** | Tamper-proof hardware transaction signing |
| Scale | **Modbus / RS-232** | Hardwired serial for tamper-proof weight data |
| Receipt | **ESC/POS** | Thermal receipt over USB |

### Other Tools
| Tool | Purpose |
|---|---|
| MessagePack | Binary serialization — packets under 200 bytes |
| The Graph | Blockchain event indexing for dashboard |
| AWS CloudWatch + Grafana | Fleet monitoring and anomaly detection |
| GitHub Actions + Docker + ECS | CI/CD and containerized deployment |
| JWT + OAuth 2.0 | Stateless API authentication |

---

## 🔄 Transaction Flow

```
1. 🌾  Farmer places grain on IoT scale
         └─ Weight sent via Modbus/RS-232

2. 🖐  Biometric scan (fingerprint / iris)
         └─ Verified against local Aadhaar hash (offline)

3. 🔐  HSM signs transaction packet
         └─ Weight + Farmer ID + Crop Grade + Timestamp → 200 bytes

4. 📡  Network-aware routing
         ├─ 4G available?  → MQTT to AWS IoT Core
         ├─ LoRaWAN range? → Mesh to gateway
         └─ Neither?       → Queue in PouchDB → SMS when possible

5. ⛓  Smart contract triggered on Polygon PoS
         └─ Buyer funds locked in escrow automatically

6. ✅  Settlement in < 90 seconds
         ├─ UPI / AEPS payment → farmer's bank account
         ├─ Thermal receipt printed
         ├─ e-WRS token minted on-chain
         └─ Kisan Score updated
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+
- Docker
- AWS CLI configured
- Polygon Mumbai testnet wallet

### Frontend (React Dashboard)
```bash
git clone https://github.com/your-org/kisanpay.git
cd kisanpay/dashboard
npm install
npm run dev
```

### Backend (FastAPI)
```bash
cd kisanpay/backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Smart Contracts (Polygon)
```bash
cd kisanpay/contracts
npm install
npx hardhat compile
npx hardhat deploy --network mumbai
```

### Environment Variables
```env
# AWS
AWS_IOT_ENDPOINT=your-iot-endpoint.amazonaws.com
AWS_REGION=ap-south-1

# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/kisanpay

# Blockchain
POLYGON_RPC_URL=https://polygon-rpc.com
PRIVATE_KEY=your-deployer-key

# Aadhaar
UIDAI_AUA_CODE=your-aua-code
UIDAI_ASA_CODE=your-asa-code
```

---

## 🌍 SDG Alignment

| Goal | Alignment |
|---|---|
| **SDG 1** — No Poverty | Eliminates 15–30 day payment delay; breaks predatory debt cycle |
| **SDG 2** — Zero Hunger | e-WRS pledge reduces ₹92,651 Cr annual post-harvest distress sales |
| **SDG 8** — Decent Work | Kisan Score integrates 146M farmers into the formal economy |
| **SDG 9** — Infrastructure | Builds last-mile financial rails for 650,000+ unconnected villages |
| **SDG 10** — Reduced Inequalities | Zero smartphone/literacy requirement; biometric-only access |
| **SDG 13** — Climate Action | e-WRS enables crop insurance underwriting; IFC/GCF fundable |

---

## 📁 Repository Structure

```
kisanpay/
├── dashboard/          # React.js admin + buyer PWA
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── KisanPayAnimated.jsx   # Full pitch deck component
├── backend/            # Python FastAPI
│   ├── api/
│   ├── models/
│   ├── ml/             # Kisan Score credit engine
│   └── main.py
├── contracts/          # Solidity smart contracts
│   ├── KisanEscrow.sol
│   ├── eWRS.sol
│   └── KisanLoan.sol
├── terminal/           # Flutter terminal UI
│   ├── lib/
│   └── pubspec.yaml
├── infra/              # Terraform AWS infrastructure
│   └── main.tf
└── README.md
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**KISAN PAY** · Farm-to-Market Financial Infrastructure

*Built for 500 million smallholder farmers globally*

</div>
