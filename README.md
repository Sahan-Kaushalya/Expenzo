# Expenzo

Expenzo is a mobile personal-finance app for recording income and expenses and keeping track of a monthly budget. It was created as a practical project for the **HANDHELD DEVICE PROGRAMMING I - React Native** subject.

## About the project

The project was completed in **02 days** as a short, hands-on assignment to apply and demonstrate the React Native theory and practical concepts covered in the subject. The completed app was also used for a short viva, where we explained the project and the concepts used to build it.

## What you can do

- Create an account and sign in.
- View a dashboard with monthly income/budget, expenses, and remaining balance.
- Add income and expenses with a category, amount, date, and optional note.
- Review transactions and see their details.
- Search transactions and filter them by this month, last month, or the last three months.
- View and update profile information.
- Keep signed-in user details on the device using local storage.

## Technologies and concepts

- **React Native** for building the mobile interface with native components.
- **Expo** for the app development and run workflow.
- **TypeScript** for typed application code and navigation parameters.
- **React Navigation** for moving between the splash, login, sign-up, home, profile, and transaction screens.
- **AsyncStorage** for persisting user data on the device.
- **HTTP REST requests with `fetch`** to communicate with the Expenzo backend for authentication, profile updates, categories, and transaction data.
- **React hooks and component state** for screen state and interactive forms.
- Supporting interface libraries for date selection, category pickers, dialogs, loading indicators, icons, gradients, and modals.

## Screens

| Screen | Purpose |
| --- | --- |
| Splash | Shows the app branding and loading progress before opening the sign-in screen. |
| Login | Signs in an existing user and saves returned user details locally. |
| Sign up | Collects account details and sends a registration request. |
| Home | Displays budget totals, lets the user add income or expenses, and shows recent transactions. |
| Transactions | Lists transactions with search, date-range filters, and a transaction-details view. |
| Profile | Displays account information and lets the user update profile details. |

## Getting started

### Requirements

- Node.js and npm
- An Android or iOS device/emulator, or a browser for Expo's web preview
- Access to a compatible Expenzo backend

### Install and run

```bash
npm install
npx expo start
```

Once Expo starts, follow the terminal instructions to open the app on a device/emulator or use the available preview option.

## Backend configuration

Account, profile, category, and transaction features depend on the Expenzo backend API; the backend is not included in this repository. The app's screens currently define the API base URL in their source files. Update those values to the address of a reachable backend before running the app. A development server address must be reachable from the device or emulator, not just from the development computer.

## Project structure

```text
.
├── App.tsx                 # Navigation container and screen routes
├── index.ts                # Expo entry point
├── src/
│   ├── Login.tsx            # Sign-in screen
│   ├── Splash.tsx           # Splash screen
│   ├── component/           # Reusable UI components
│   └── screens/             # Home, sign-up, profile, transactions
└── assets/                  # App logo and interface images
```

## Learning outcomes
> [!NOTE]
> This project brought together practical subject concepts including reusable components, typed props, React state and effects, form input, stack navigation, local device storage, native date/category controls, asynchronous API requests, and user feedback for loading and errors. It was a focused two-day learning project rather than a production-ready finance service.
