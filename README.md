> **Lab demonstration — not production.** Synthetic sign-language interface; no verified recognition model or camera pipeline. Backend-independent demonstration UI: existing frontend uses local synthetic data; any separately supplied backend is a separate prototype. Original conceptual claims and benchmark figures below are unverified. [Engineering audit and limitations](docs/LABS_AUDIT.md).

**Frontend local preview:** `cd code/frontend && npm install && npm run dev` (sample data only).

# NeuroSign
# AI-Powered Sign Language Recognition for Clinical Environments

[![FastAPI](https://img.shields.io/badge/FastAPI-0.109.0-green?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)](https://reactjs.org)
[![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.9+-yellow?style=for-the-badge&logo=python)](https://python.org)

> Breaking communication barriers in healthcare with real-time AI sign language recognition

## 🌟 Overview

NeuroSign is a cutting-edge assistive technology system designed for clinical environments, enabling real-time American Sign Language (ASL) recognition to facilitate communication between deaf or hard-of-hearing patients and healthcare providers. With 94.7% accuracy and 23ms latency, it delivers instant, reliable translation during medical consultations.

## ✨ Features

- **Real-time Recognition**: Sub-30ms inference latency for seamless communication
- **High Accuracy**: 94.7% accuracy on clinical sign language dataset
- **Multi-hand Support**: Detects and tracks two-handed signs
- **Privacy-First**: On-device processing ensures HIPAA compliance
- **Clinical Integration**: Designed for hospital information systems
- **Adaptive Processing**: Handles varying lighting and signing styles
- **Confidence Scoring**: Real-time reliability metrics for predictions
- **Detection History**: Comprehensive logging for medical records

## 🏗️ Architecture

```mermaid
graph TB
    A[Camera Input] --> B[Frame Preprocessing]
    B --> C[MediaPipe Hand Detection]
    C --> D[Landmark Extraction]
    D --> E[Temporal LSTM Network]
    E --> F[Sign Classification]
    F --> G[Confidence Scoring]
    G --> H[Output Display]
    
    I[FastAPI Backend] --> J[Model Inference Engine]
    J --> K[Detection History DB]
    K --> L[Analytics Dashboard]
    
    M[React Frontend] --> N[Real-time Video Stream]
    N --> O[Prediction Display]
    O --> P[Settings Management]
    
    style A fill:#00d4ff
    style H fill:#00d4ff
    style I fill:#10b981
    style M fill:#f59e0b
```

## 🚀 Quick Start

### Backend Setup

```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8000`

### Frontend Setup

```bash
cd code/frontend
npm install
npm run dev
```

The application will be available at `http://localhost:3000`

## 📊 Performance Metrics

| Metric | Value |
|--------|-------|
| Accuracy | 94.7% |
| Latency | 23ms |
| FPS | 45 |
| Model Size | 45MB |
| Supported Signs | 10 clinical signs |

## 🔧 API Endpoints

- `GET /` - System status
- `GET /health` - Health check
- `GET /metrics` - Model performance metrics
- `POST /predict` - Sign language prediction
- `POST /upload-frame` - Frame upload for detection
- `GET /signs` - List of supported signs

## 🏥 Clinical Use Cases

- **Emergency Departments**: Rapid communication during triage
- **Outpatient Clinics**: Routine consultation support
- **Inpatient Care**: Ongoing patient communication
- **Surgical Prep**: Pre-operative instructions
- **Pharmacy**: Medication guidance

## 🔒 Privacy & Security

- **Local Processing**: All inference performed on-device
- **HIPAA Compliant**: No data leaves the clinical environment
- **No Cloud Dependency**: Offline operation capability
- **Encrypted Storage**: Detection history securely stored

## 📚 Documentation

Detailed academic abstract available in [docs/Abstract.md](docs/Abstract.md)

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- MediaPipe team for hand tracking technology
- Clinical partners for dataset curation
- Open-source AI community

---

Built with ❤️ for accessible healthcare
