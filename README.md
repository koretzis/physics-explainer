# Physics Explainer ⚛️

> *"Bridging the gap between intuition and mathematical rigor."*

## 📖 Overview
Physics Explainer is a modern web application designed to visualize complex concepts through multiple lenses. It serves as a proof-of-concept for "Physgital" interfaces, leveraging **Generative AI** for explanations and a **Real-Time Cloud Database** for a collaborative, live-syncing history.

## 🛠 Tech Stack
* **Frontend Core:** Angular 18 (Standalone Components, Signals, Control Flow)
* **Architecture:** Clean Architecture with strictly typed Contracts (Interfaces)
* **AI Engine:** Google Gemini 1.5 Flash (via JSON streaming)
* **Database:** InstantDB (Real-time synchronization across clients)
* **Visualization:** Mermaid.js (Auto-generated system diagrams)
* **Styling:** Tailwind CSS (Responsive Dark Mode)
* **Interaction:** Web Speech API (Text-to-Speech)

---

## 🚀 How to Run (Step-by-Step)

### 1. Prerequisites
Before you start, make sure you have:
* **Node.js** (v18+) installed.
* A **Gemini API Key** (Get it free: [Google AI Studio](https://aistudio.google.com/app/apikey))
* An **InstantDB App ID** (Get it free: [InstantDB](https://www.instantdb.com/) -> Create App)

### 2. Installation

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/physics-explainer.git](https://github.com/YOUR_USERNAME/physics-explainer.git)
    cd physics-explainer
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    ng serve
    ```

4.  **Open your browser**
    Navigate to `http://localhost:4200`.

---

## 🔐 How to Use (The Login Flow)

This app follows a **"Bring Your Own Key" (BYOK)** architecture. No keys are hardcoded.

1.  **Initialize System:**
    When the app loads, you will see a secure login screen.
    * **Gemini API Key:** Paste your key from Google AI Studio. (Powers the "Brain").
    * **InstantDB App ID:** Paste your App ID from InstantDB. (Powers the "Memory").
    * Click **Connect to Mainframe**.

2.  **Run an Experiment:**
    * Type a concept (e.g., **"Dark Matter"**, **"Photosynthesis"**, **"Entropy"**).
    * Press **Enter** or click **Explain**.

3.  **Observe the Multimodal Output:**
    * **Left Panel:** Simplified explanation ("Like I'm 5").
    * **Right Panel:** Academic explanation ("PhD Level").
    * **Bottom Panel:** A generated flowchart diagram.
    * **Audio:** Click the speaker icon (🔊) to hear the explanation.

4.  **Real-Time Sync:**
    * Open the app in a second window or browser.
    * Login with the *same* InstantDB App ID.
    * Any query made in one window will **instantly appear** in the history timeline of the other window.

---

## 👨‍💻 Author
**Stelios Anastasakis**
*Physicist & Software Engineer*