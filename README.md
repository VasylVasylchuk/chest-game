# 🏴‍☠️ Chest Quest: Production Ready PixiJS Game

High-performance, web-based interactive chest game built with **PixiJS v8** and **Next.js**. Engineered for reliability, smooth state management, and optimized resource handling.

## 🚀 Quick Start

### Prerequisites
- **Node.js**: 18.0.0 or higher
- **npm**: 9.0.0 or higher

### Installation
1. Clone the repository and navigate to the root folder.
2. Install dependencies:

```
npm i 
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🏗 System Architecture

The project follows a modular architecture to ensure scalability and ease of maintenance.

### Core Modules
- **`GameCanvas.tsx` (Controller)**: Acts as the primary orchestrator. Manages the PixiJS application lifecycle, stage switching (Main vs. Bonus), and high-level game state.
- **`Chest.ts` (Entity)**: A self-contained factory function that encapsulates chest behavior, visual updates, and result randomization.
- **State Machine**: Implements a strict flow between **Disabled**, **Active**, and **Animation** states to prevent race conditions during user interaction.

## 🛠 Technical Implementation Details

### 1. Resource Optimization
- **Single-Instance Text Rendering**: The service utilizes a single persistent `PIXI.Text` instance for bonus amounts, updating only the string buffer to minimize garbage collection (GC) pressure.
- **Safe Lifecycle Management**: Implements a custom `setSafeTimeout` wrapper and `timeoutRefs` registry. This ensures that all asynchronous tasks are cleared upon component unmount, preventing memory leaks.

### 2. Game Flow & Logic
- **Interlock System**: When a chest is selected, all other interactive elements are immediately locked to ensure animation integrity and prevent multi-click bugs.
- **Randomization**: Dual-layer randomization for `Win/Loss` and `Regular/Bonus` outcomes, calculated at the moment of interaction.
- **Automatic Session Reset**: Upon completion of 6 rounds, the system performs a soft-reset, restoring all entities to their initial state without requiring a page reload.

## 🛡 Performance & Reliability
- **PixiJS v8 WebGL/WebGPU**: Leverages hardware acceleration for ultra-smooth 60FPS animations.
- **Zero-Footprint Init**: Uses an `isSafeToInit` flag to prevent duplicate canvas mounting during React StrictMode or fast refreshes.
- **Production Styling**: Integrated with **Tailwind CSS** for a responsive, containerized layout.
   
