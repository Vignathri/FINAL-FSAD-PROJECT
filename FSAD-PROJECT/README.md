# FSAD Project

## Overview
The FSAD Project is a web application designed to demonstrate the implementation of a full-stack application using TypeScript. This project includes a structured approach to organizing code, with separate directories for controllers, models, routes, services, and types.

## Project Structure
```
FSAD-PROJECT
├── src
│   ├── index.ts            # Entry point of the application
│   ├── controllers         # Contains route handling logic
│   ├── models              # Defines data structures and manipulation methods
│   ├── routes              # Sets up application routes
│   ├── services            # Contains business logic and interacts with models
│   └── types               # Defines request and response interfaces
├── public
│   └── index.html          # Frontend HTML structure
├── tests
│   └── unit                # Contains unit tests for the application
├── .github
│   └── workflows           # CI configuration
├── package.json            # NPM configuration
├── tsconfig.json           # TypeScript configuration
├── .eslintrc.json          # ESLint configuration
├── .gitignore              # Git ignore file
└── README.md               # Project documentation
```

## Setup Instructions
1. **Clone the repository:**
   ```
   git clone https://github.com/Vignathri/FSAD-PROJECT.git
   ```

2. **Navigate to the project directory:**
   ```
   cd FSAD-PROJECT
   ```

3. **Install dependencies:**
   ```
   npm install
   ```

4. **Run the application:**
   ```
   npm start
   ```

## Usage
- Access the application in your web browser at `http://localhost:3000`.
- The application supports various routes defined in the controllers.

## Testing
- Unit tests are located in the `tests/unit` directory.
- To run tests, use the following command:
  ```
  npm test
  ```

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.