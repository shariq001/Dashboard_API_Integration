# Front-End Assessment - Inbox Workspace

A high-fidelity, interactive messaging dashboard built with Next.js, featuring a dynamic selection homepage and a robust Inbox management system.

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

## 🔌 APIs Integrated

This project utilizes live dummy data to simulate a real-world production environment:

-   **[DummyJSON Users API](https://dummyjson.com/users):** 
    - Used to populate the sidebar "Recent Users" list.
    - Used to generate the master conversation list in the Inbox.
    - Provides rich metadata including company details, contact info, and profile images for the "User Details" panel.
-   **[JSONPlaceholder](https://jsonplaceholder.typicode.com):** (Initial integration for comments/messages simulation).

---

## 🧠 Assumptions Made

During the development process, the following architectural and design decisions were made to align with the provided visual references:

1.  **Unified Inbox Focus:** While the initial design suggested multiple views (AI, Campaign, etc.), the requirements were refined to focus on a single, highly-detailed **Inbox Workspace** with advanced state management.
2.  **Homepage Aesthetic:** The "Blue Glowing" gradient and animated extraction sequence are strictly restricted to the homepage to create a high-impact entry experience.
3.  **Dashboard Theme:** The dashboard itself strictly follows a high-contrast **Pure Black & White** theme (with user-selectable Light/Dark modes) to ensure professional clarity and focus.
4.  **Font Implementation:** The "SF Compact" font requirement is handled via a system font stack that prioritizes Apple's native San Francisco fonts, falling back to standard clean sans-serifs on non-Apple devices.
5.  **State Management:** To support real-time updates (like Favoriting, Archiving, and Deletion) across separate components (Sidebar vs. Inbox View), state was lifted to the common `DashboardLayout` parent.
6.  **"New Campaign" Logic:** In the context of the unified Inbox, the "New Campaign" action is interpreted as "Add New Contact/Conversation" to maintain dashboard interactivity.
7.  **Auto-Close Behavior:** Standard UX patterns were assumed for header dropdowns, which close automatically when clicking outside the active area.

---

## ✨ Key Features
- **Honeycomb Selection:** Tree-aligned icons with shared-element animations.
- **Dynamic Folders:** Functional "Favorites" and "Archived" logic with live badges.
- **Advanced Chat:** 3-pane layout with minimizable panels, emoji picker, and file attachment support.
- **Real-time Search:** Keyword-based filtering for finding conversations instantly.
