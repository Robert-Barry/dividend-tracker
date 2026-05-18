# Dividend Tracker: Full-Stack Financial Dashboard

<img width="300" height="615" alt="dividend-1a" src="https://github.com/user-attachments/assets/aedd122b-309b-4081-9c19-34de86423d7b" />&emsp;&emsp;
<img width="300" height="615" alt="dividend-2a" src="https://github.com/user-attachments/assets/25ad382f-47c6-4e64-8bb9-d30f15c3e4cd" />

## Overview
Dividend Tracker is a full-stack, cross-platform mobile application built to visualize stock dividend histories and financial data. The architecture focuses on secure data fetching and performant data visualization, utilizing a React Native mobile frontend and a dedicated Node.js proxy server. This project is structured as a monorepo, housing both the React Native mobile client and the Node.js proxy server in a single repository for streamlined version control and deployment.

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
