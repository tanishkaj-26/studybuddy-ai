# StudyBuddy AI

StudyBuddy AI is a personalized learning assistant built with Next.js and powered by Google's Gemini models through Genkit. It's designed to help students create study plans, get tutoring assistance, and track their progress in a modern, easy-to-use interface.

## Features

- **Personalized Study Planner:** Generate custom study schedules based on course name, exam dates, learning preferences, and topics.
- **AI Tutor:** Get instant help and explanations for your questions in a real-time chat interface.
- **Daily Check-ins:** Track daily stress levels and academic progress.
- **Dashboard:** Visualize your progress and stress levels over time with an interactive chart.
- **Firebase Integration:** Secure user authentication and data storage with Firebase.

## Getting Started

Follow these instructions to set up and run the project on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) (or another package manager like yarn or pnpm)
- A Firebase project with Firestore and Authentication enabled.

### 1. Clone the Repository

First, clone the repository to your local machine. If you haven't pushed it to GitHub yet, you can download the code and initialize a git repository.

### 2. Install Dependencies

Navigate to the project directory and install the required packages.

```bash
npm install
```

### 3. Set Up Environment Variables

This project requires a Firebase configuration to connect to your backend services.

1.  **Get your Firebase config:**
    - Go to your Firebase project in the [Firebase Console](https://console.firebase.google.com/).
    - In your Project settings (click the gear icon), under the "General" tab, find your web app.
    - Click the "SDK setup and configuration" section and select "Config".
    - This will show you a `firebaseConfig` object.

2.  **Update the config file:**
    - Open the file `src/firebase/config.ts`.
    - Replace the existing `firebaseConfig` object with the one from your Firebase project.

3.  **Set up Genkit (Gemini API):**
    - You will need a Google Gemini API key. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).
    - Create a file named `.env.local` in the root of your project.
    - Add your API key to this file:

    ```
    GEMINI_API_KEY=YOUR_API_KEY_HERE
    ```

### 4. Run the Development Server

Once the dependencies are installed and environment variables are set, you can run the development server.

```bash
npm run dev
```

The application should now be running at [http://localhost:9002](http://localhost:9002).

---

After you follow the `git` commands I provided earlier, your project will be on GitHub with this much-improved README.