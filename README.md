# TypeScript Calculator with React UI

A modern calculator application built with TypeScript for the backend logic and React.js for the user interface.

## Features

- **TypeScript Backend Logic**: Clean, type-safe calculator engine with proper state management
- **React.js UI**: Modern, responsive interface with smooth animations
- **Basic Operations**: Addition, subtraction, multiplication, and division
- **Memory Functions**: Clear (C) and Clear Entry (CE) operations
- **Decimal Support**: Full decimal number support
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient background with card-style calculator design

## Project Structure

```
src/
├── calculator/
│   └── Calculator.ts          # TypeScript calculator logic
├── components/
│   ├── Button.tsx             # Reusable button component
│   └── Display.tsx            # Calculator display component
├── App.tsx                    # Main application component
├── App.css                    # Application styles
├── index.tsx                  # Application entry point
└── index.css                  # Global styles
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download the project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm start
```

The application will open in your default browser at `http://localhost:3000`

### Building for Production

Create a production build:

```bash
npm run build
```

## Usage

The calculator interface is intuitive and follows standard calculator conventions:

1. **Number Buttons (0-9)**: Input digits
2. **Operation Buttons (+, -, ×, ÷)**: Perform mathematical operations
3. **Equals Button (=)**: Calculate the result
4. **Clear Button (C)**: Clear all values and reset the calculator
5. **Clear Entry Button (CE)**: Clear the current entry
6. **Decimal Button (.)**: Input decimal points

## TypeScript Features

The calculator logic includes:

- **Strong Typing**: All functions and interfaces are properly typed
- **State Management**: Clean state management with immutable updates
- **Error Handling**: Division by zero protection
- **Operation History**: Tracks previous values for chained operations

## Responsive Design

The calculator is fully responsive and works on:

- Desktop computers (320px width)
- Tablets (280px width)  
- Mobile devices (260px width)

## Technologies Used

- **TypeScript**: For type-safe JavaScript
- **React.js**: For the user interface
- **CSS3**: For styling and animations
- **Create React App**: For project setup and configuration

## License

This project is open source and available under the MIT License.
