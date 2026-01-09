# Physics Explainer ⚛️

> *"Bridging the gap between intuition and mathematical rigor."*

![Project Screenshot](https://via.placeholder.com/800x400?text=Physics+Explainer+Dashboard)
*(Note: Replace this link with a real screenshot of your app)*

## 📖 Project Overview
As a physicist and engineer, I often find that true understanding comes from viewing a concept through multiple lenses: the intuitive ("Explain like I'm 5") and the rigorous ("PhD Level").

**Physics Explainer** is a modern web application designed to visualize this duality. It leverages Generative AI to decompose complex scientific concepts into simplified analogies, academic definitions, and dynamic system diagrams.

It serves as a playground for exploring **Multimodal Interaction** (Text, Visuals, Audio) within a strictly typed, enterprise-grade Angular architecture.

## ✨ Key Features
* **Dual-Perspective Engine:** Simultaneously generates simplified metaphors and formal scientific explanations using the Gemini 1.5 Flash model.
* **Dynamic Visualization:** Automatically converts abstract concepts into flowchart diagrams using `Mermaid.js`.
* **Multimodal Accessibility:** Features Text-to-Speech integration (Web Speech API) for auditory learning.
* **Session Persistence:** Maintains a local history of "discoveries" using a chronological timeline.

## 🛠 Tech Stack
This project is built with a focus on **Modern Angular (v18)** standards and Clean Architecture.

* **Framework:** Angular 18 (Standalone Components)
* **State Management:** Signal-based State Object Pattern (Redux-inspired)
* **AI Integration:** Google Generative AI SDK (Gemini) with JSON-mode streaming
* **Styling:** Tailwind CSS (Responsive Dark Mode)
* **Visualization:** Mermaid.js
* **Language:** TypeScript (Strict Mode)

## 🚀 Getting Started

### Prerequisites
* Node.js (v18+)
* A Google Gemini API Key

### Installation

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/physics-explainer.git](https://github.com/YOUR_USERNAME/physics-explainer.git)
    cd physics-explainer
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    ng serve
    ```

4.  **Open your browser**
    Navigate to `http://localhost:4200`. You will be prompted to enter your Gemini API Key (stored locally in session).

## 📐 Architecture Decisions
* **Signals over Observables:** utilized Angular Signals for synchronous reactivity and finer-grained DOM updates.
* **Service-Model Separation:** All data interactions are strictly typed via TypeScript Interfaces (`models.ts`) to ensure data integrity across the app.
* **Prompt Engineering:** Uses a specialized system prompt to enforce strict JSON output from the LLM, ensuring the UI never breaks due to unstructured data.

## 👨‍💻 Author
**Stelios Anastasakis**
*Physicist & Software Engineer*