#  Weather Application Task- Sairaj Gulve

A full-stack weather application that provides real-time weather conditions. Built with **Spring Boot** (Backend) and **React** (Frontend).

##  Setup & Installation Instructions

Follow these steps to run the application locally.

### Prerequisites
Ensure you have the following installed on your machine:
* **Java JDK 17** or higher
* **Node.js** & **npm**
* **Maven** (optional, as the project includes a wrapper)

---

### 1️⃣ Run the Backend (Spring Boot)

The backend runs on port `8081` and handles API requests to OpenWeatherMap.

1.  Open a terminal and navigate to the `weather` folder:
    ```bash
    cd weather
    ```

2.  **Configure API Key** (If needed):
    * Open `src/main/resources/application.properties`
    * Ensure the `weather.api.key` property contains a valid OpenWeatherMap API key.

3.  Run the application using the Maven wrapper:
    * **Mac/Linux:**
      ```bash
      ./mvnw spring-boot:run
      ```
    * **Windows (Command Prompt):**
      ```cmd
      mvnw spring-boot:run
      ```

** The backend will start at:** `http://localhost:8081`

---

### 2️ Run the Frontend (React)

The frontend runs on port `3000` and communicates with the backend.

1.  Open a **new terminal window** (do not close the backend terminal) and navigate to the `weather-frontend` folder:
    ```bash
    cd weather-frontend
    ```

2.  Install the required dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm start
    ```

** The application will open automatically in your browser at:** `http://localhost:3000`

---

## 🚀 Features

 **Real-time Weather Data:** Fetches live temperature, humidity, wind speed, visibility, and cloud cover.
 **Recent Searches:** Automatically saves and displays the last 5 searched cities for quick access.
 **Error Handling:** Gracefully handles invalid city names and API errors.
 **Responsive UI:** Built with **Framer Motion** for smooth animations and a modern aesthetic.

##  Screenshots

#   UI will change as per the current weather condition. For reference, kindly refere following images.

#  Main Page with catching 
<img width="1920" height="912" alt="main_new" src="https://github.com/user-attachments/assets/2da1b2e6-17bc-4e3d-b1d9-adb6d37f7f01" />

#  Smoky weather
<img width="1920" height="912" alt="smoke_new" src="https://github.com/user-attachments/assets/04008faa-e330-4820-9f1c-2f2ecc97a51f" />

#  Rainy weather
<img width="1920" height="912" alt="rainy_new" src="https://github.com/user-attachments/assets/0d2769a8-2a8f-4519-bb68-9528c10e1fb5" />

#  Cloudy weather
<img width="1920" height="912" alt="clouds_new" src="https://github.com/user-attachments/assets/48f7f2a4-61af-4522-bc22-a44119985e21" />

#  Clear weather
<img width="1920" height="912" alt="clear_new" src="https://github.com/user-attachments/assets/1f13f8ef-461b-43be-a26f-e5ca587fe1ce" />


##  Tech Stack

### Backend
 **Java 17**
 **Spring Boot 3.x**
 **Maven**
 **REST Template** (External API integration)
 **Lombok**

### Frontend
 **React.js**
 **Axios** (HTTP Client)
 **Framer Motion** (Animations)
 **Lucide React** (Icons)
 **CSS Modules & Flexbox**

---

## Project Structure

This repository is organized as a monorepo containing both the server and client logic:

```text
├── weather/             # Spring Boot Backend Application
│   ├── src/main/java    # Java Source Code (Controller, Service, Model)
│   ├── pom.xml          # Maven Dependencies
│   └── mvnw             # Maven Wrapper
│
├── weather-frontend/    # React Frontend Application
│   ├── src/             # React Components (App.js, CSS)
│   ├── public/          # Static Assets
│   └── package.json     # Node Dependencies
│
└── README.md            # Project Documentation

