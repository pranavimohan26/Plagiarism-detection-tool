# ⟨ Plagiarism Detector ⟩
### Modern Similarity Detection powered by LCS & Dynamic Programming

A premium, high-performance web application designed to detect similarities between documents using word-level tokenization and state-of-the-art visual design.

---

## ✨ Features
- **LCS Core Logic**: Utilizes the Longest Common Subsequence (LCS) algorithm via Dynamic Programming (O(min(n, m)) space optimization).
- **Aurora UI**: High-end aesthetic design with glassmorphism, glowing gradients, and smooth animations.
- **Dynamic Themes**: Seamlessly switch between a vibrant **Aurora Dark Mode** and a clean **Pastel Light Mode**.
- **Real-Time Analysis**: Instant similarity percentage calculation with smooth progress bar animations.
- **Smart Highlighting**: Automatically identifies and displays matching word tokens.
- **File Portability**: Load `.txt` files directly into the editor for quick analysis.

## 🛠️ Technology Stack
- **Library**: [React.js](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Logic**: JavaScript (ES6+)
- **Styling**: Premium Vanilla CSS (custom properties, mesh gradients)
- **Typography**: Plus Jakarta Sans & JetBrains Mono

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)

### Installation & Run
1. Clone the repository and navigate to the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the application in your browser: [http://localhost:5173](http://localhost:5173)

---

## 🧠 How it Works
The application breaks down each document into lowercase word tokens, stripping punctuation. It then builds a Dynamic Programming table to find the longest sequence of words that appear in both documents in the same order.

The similarity score is calculated using the Sørensen–Dice inspired formula:
**Similarity (%) = (2 × LCS_length) / (len1 + len2) × 100**

---
*Created by Antigravity AI Assistant.*
