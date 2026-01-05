# Med Square - The Operating System for Medical AI Research

[![Built with Google Antigravity](https://img.shields.io/badge/Built%20with-Google%20Antigravity-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://deepmind.google/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

### 🔗 **Live Demo: [med-square-86b60.web.app](https://med-square-86b60.web.app/)**

**Med Square** is a unified workspace for multimodal medical AI analysis. It enables researchers to benchmark advanced models like **Gemini 2.0 Flash**, **Med-Flamingo**, and **LLaVA-Med** side-by-side, access real-time investigation feeds, and manage clinical note summarization in a secure, privacy-first environment.

![Med Square Dashboard](assets/dashboard_new.jpg)

> **Note:** This is a **Showcase Repository**. It contains the visual assets, architectural overview, and selected code samples to demonstrate the engineering quality of the project. The full business logic, API services, and proprietary features remain private.

---

## 🚀 Key Features

### 1. Unified Model Catalog
Access and compare top-tier medical format models in a single interface. The platform standardizes inputs and outputs across different providers (Google, OpenAI, Hugging Face), handling the complexity of multimodal request formatting.

![Model Catalog](assets/models_hd.png)

### 2. Research Workspaces
Organize studies into dedicated projects. Each workspace maintains its own context, history, and model preferences, allowing for parallel investigation of "Lung Pathology" vs. "Clinical Notes" without context switching costs.

![Projects](assets/projects_hd.png)

### 3. BYO-Key Privacy Architecture
Med Square operates on a **"Bring Your Own Key" (BYO-Key)** architecture.
*   **Zero Data Retention:** Your API keys and patient data are stored locally in your browser (IndexedDB).
*   **Direct-to-Provider:** Calls go directly from your client to the Model Provider (e.g., Google Vertex AI), bypassing our servers entirely for maximum privacy compliance.

---

## 🛠 Engineering & Architecture

This project is built with a focus on type safety, component modularity, and clean UI/UX patterns.

### Tech Stack
*   **Frontend:** React 18 with TypeScript using Vite.
*   **Styling:** TailwindCSS for a custom, glassmorphism-inspired design system.
*   **State:** Context API for global auth and settings management.
*   **Deployment:** Firebase Hosting + CI/CD.

### Code Quality Samples

We have included key files in this repository to demonstrate the engineering standards used in Med Square:

*   **[src/LandingPage.tsx](src/LandingPage.tsx)**:
    *   Demonstrates **Component Composition** and **Responsive Design**.
    *   Showcases standard usage of Tailwind utility classes for complex layouts (Bento grids, hover effects).
    *   Implements accessible, semantic HTML structure.

*   **[src/types.ts](src/types.ts)**:
    *   Demonstrates **Domain Modeling** with TypeScript.
    *   Example of enforcing strict typing across the "Model", "User", and "Chat" domains to prevent runtime errors.

---

## 🚦 How to Use

### Quick Start (Guest Mode)
Explore the UI and features instantly without API keys.
1.  Navigate to the [Live Demo](https://med-square-86b60.web.app/).
2.  Click **"Try Guest Mode"** or **"Guest Mode"** in the top right.
3.  Browse the Dashboard, Model Catalog, and pre-loaded Project workspaces.

### Full Power (BYO-Key)
To perform actual live inference and analysis:
1.  Click **"Sign In"** to authenticate via Google.
2.  Navigate to **Settings**.
3.  Enter your **Google Gemini API Key** (or OpenAI/HuggingFace keys).
4.  Your key is encrypted and stored locally in your browser.
5.  Start a new Chat or Project to run queries against medical texts and images.

---

## 🔮 Roadmap & Future Development

Med Square is evolving rapidly. Here is what's next:

*   🤖 **Agentic Research workflows**: Autonomous agents that can scrape PubMed, summarize 50+ papers, and generate a meta-analysis report overnight.
*   📱 **Mobile Companion App**: A React Native companion for monitoring long-running inference jobs and receiving research alerts on iOS/Android.
*   ⚡ **Browser-Based Inference**: Integration of WebGPU to run localized models (like Llama-3-8b) directly in the browser for zero-latency analysis.

### Premium Enterprise Plan (Coming Soon)
*   🔐 **SSO & Team Management**: Centralized billing and role-based access control for research labs.
*   🏥 **FHIR Integration**: Direct connectivity with Electronic Health Records (EHR) for secure clinical data context.
*   ☁️ **Dedicated GPU Clusters**: Access to fine-tuned proprietary models hosted on private infrastructure.

---
© 2026 Med Square AI. Research Use Only.
