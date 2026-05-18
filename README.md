# Dividend Tracker: Full-Stack Financial Dashboard
<img width="886" height="1816" alt="dividend-1" src="https://github.com/user-attachments/assets/d322941f-b770-4a3c-acba-66f2e1ec6807" width="200" />
<img width="886" height="1814" alt="dividend-2" src="https://github.com/user-attachments/assets/410b61cf-9f30-43f9-9c64-7b4b6185a94d" width="200" />
## Overview
Dividend Tracker is a full-stack, cross-platform mobile application built to visualize stock dividend histories and financial data. The architecture focuses on secure data fetching and performant data visualization, utilizing a React Native mobile frontend and a dedicated Node.js proxy server.

## Architecture & Security
To ensure the security of third-party API credentials and reduce the processing load on the mobile client, this application implements a Node.js proxy server. The mobile client never interacts with the Alpha Vantage API directly; instead, it requests formatted data sets from the custom backend, demonstrating a secure, production-ready approach to mobile-API architecture.

## Tech Stack

| Domain | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React Native, Expo | Cross-platform mobile UI deployment |
| **Backend** | Node.js | Proxy server for secure API key management and data formatting |
| **Language** | TypeScript | Strict type-safety across both client and server |
| **Data Viz** | `react-native-chart-kit`, `react-native-svg` | Rendering responsive, interactive financial charts |
| **External API** | [Alpha Vantage](https://www.alphavantage.co/) | Real-time and historical financial data sourcing |

## AI-Assisted Development Workflow
This project was developed using modern, AI-assisted engineering practices. Google Gemini was utilized as a pair-programming partner to validate architectural decisions, debug complex state flows, and accelerate the implementation of advanced React Native concepts.

## Core Features
* **Secure Data Pipeline:** A decoupled Node.js backend handles all direct communication with the Alpha Vantage API.
* **Financial Data Visualization:** Dynamic, responsive charting of dividend histories utilizing SVG rendering.
* **Cross-Platform Consistency:** Unified mobile experience across iOS and Android via the Expo framework.
