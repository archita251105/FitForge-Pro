# **App Name**: FitForge Pro

## Core Features:

- Secure User Authentication & Profile Setup: Enables users to register, log in, manage their profile details (name, age, gender, height, weight, activity level, fitness goal, target weight, experience level), and reset passwords securely using Firebase Authentication. Stores profile data in Firestore.
- Intelligent Body Assessment & Goal Recommendation: Guides users through manual input of body metrics, with an option for image upload (mock AI scan). Calculates BMI and uses an AI tool to suggest personalized fitness goals (e.g., Weight Gain, Muscle Gain, Fat Loss) based on assessment, while allowing manual goal override.
- Personalized Workout Plan Generation: An AI tool that dynamically creates and manages a weekly workout schedule tailored to the user's chosen fitness goal, experience level, and body assessment data. Stores and retrieves plans from Firestore.
- Comprehensive Exercise Library: Provides a curated, interactive library of exercises, categorized by muscle group, with detailed instructions and visual aids. Users can browse and select exercises to build custom workouts. Exercises are stored in Firestore.
- Advanced Activity & Calorie Tracking: Allows users to log daily calorie intake, tracks estimated calories burned, steps taken (using device sensors), and water intake. Calculates BMR and daily calorie needs based on goals, storing all activity data in Firestore.
- Workout Logging & Progress Tracking: Enables users to log completed workout sets, reps, and weights. Automatically updates personal progress, provides historical workout logs, and tracks streaks. All workout data and progress metrics are saved to Firestore.
- Interactive Dashboard & Visual Analytics: Presents a personalized dashboard with an overview of key fitness metrics such as BMI, current weight, daily steps, calories, workout progress, and streaks. Displays progress over time using interactive charts and graphs fetched from Firestore.

## Style Guidelines:

- Primary theme is dark mode, featuring a deep, desaturated purple as the background. Key interactive elements and progress indicators are accented with a vibrant neon violet (#9A66FF). A complementary, slightly brighter blue (#6191FC) is used for secondary accents and to add futuristic contrast.
- Utilizes the 'Inter' sans-serif font for all text, from headlines to body copy, ensuring a modern, clean, and highly readable aesthetic consistent with objective data presentation.
- Features minimalist, geometric line-art icons. Icons incorporate subtle gradients or a 'neon glow' effect to complement the dark, glassmorphism theme, ensuring clarity and a premium feel.
- Implements a clean, modern layout characterized by 'glassmorphism cards' for clear data presentation and content segmentation. A user-friendly bottom navigation bar provides intuitive access to core app sections, with emphasis on structured spacing and clear visual hierarchy.
- Incorporates smooth and fluid animations for seamless screen transitions, interactive elements, and real-time data updates. Provides subtle visual feedback for user interactions and engaging animations for dynamic charts and graphs on the progress dashboard.