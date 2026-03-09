# Front-End Assessment - Intelligent Core Dashboard

A high-fidelity, interactive messaging dashboard built with Next.js, featuring a dynamic "Intelligent Core" entry experience and a robust, mobile-optimized Inbox management system.

## 🚀 Setup Instructions

### Prerequisites
- **Node.js**: version 18.0.0 or higher
- **npm**: version 9.0.0 or higher

### Installation
1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd assessment
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open the application:**
    Navigate to [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 🔌 APIs Used

This project utilizes live dummy data to simulate a real-world production environment:

-   **[DummyJSON Users API](https://dummyjson.com/users):** 
    - Used to populate the sidebar "Users" list.
    - Used to generate the master conversation threads in the Inbox.
    - Provides rich metadata including company titles, contact info, and profile images for the "User Details" panel.

---

## ✨ Functionalities

### 1. Intelligent Core Homepage
- **Responsive Honeycomb Grid:** An interactive selection grid that dynamically rearranges from a wide tree-like structure on desktop to a compact **2-column vertical layout** on mobile.
- **Workspace Synchronization:** High-impact entrance animation with "Synchronizing Workspace" progress indicators.
- **Glowing Background:** A performance-optimized radial gradient background with rotating rings that scales proportionally from 320px to 1600px.

### 2. Inbox Workspace
- **Advanced State Management:** Integrated "Favorite," "Archive," and "Delete" actions that update the UI in real-time across all components.
- **Robust Search:** keyword-based filtering for finding conversations and users instantly.
- **Unified Messaging UI:**
    - **Chat Input:** Perfectly aligned container with support for text, simulated file attachments, and a full emoji picker.
    - **Message History:** Auto-scrolling chat history with distinct styling for sent and received messages.
- **Adaptive Navigation:**
    - **Desktop:** Multi-pane view (Folders, List, Chat, Details) for maximum efficiency.
    - **Mobile (320px - 1024px):** Single-panel sequential flow (List → Chat → Details) with intuitive "Back" buttons to prevent overlap and overflow.

### 3. Global Features
- **Theme Switching:** Fully theme-aware UI supporting both **Dark** and **Light** modes, with the sidebar and headers adapting their contrast accordingly.
- **Skeleton Loaders:** Custom-built responsive loading states to ensure a smooth perceived performance.
- **Accessibility:** High-contrast text colors and clear interactive states for all buttons and inputs.

---

## 🧠 Assumptions Made

1.  **Mobile Navigation Flow:** For screens under 1024px, it was assumed that a sequential single-panel approach (List -> Chat -> Details) is superior to overlapping panels, ensuring a zero-overflow mobile experience.
2.  **Dashboard Hierarchy:** The "New Campaign" action is interpreted as "Add New Conversation" to maintain interactivity within the unified Inbox context.
3.  **Data Simulation:** DummyJSON users are treated as unique conversation threads. Messaging is handled in local state; data resets on page refresh as per assessment scope.
4.  **Aesthetic Consistency:** The "Intelligent Core" glow is reserved for the landing page, while the dashboard prioritizes professional clarity with a theme-aware monochrome-first palette.
5.  **Font Stack:** Standardized on a clean, modern sans-serif stack (`SF Compact` priority) to match high-fidelity interface standards.
