# Employee Management System

## Project Overview

The Employee Management System is a robust backend application designed to streamline the administration of employee and administrative data. Built with Node.js, it provides a structured RESTful API for handling user authentication, employee registration, and various database interactions. This system is ideal for organizations looking to manage their workforce efficiently through a programmatic interface.

## Key Features & Benefits

*   **Modular Architecture**: Follows a clear separation of concerns with dedicated `controllers`, `services`, and `DAO` (Data Access Object) layers, making the codebase maintainable and scalable.
*   **Administrator Management**: Secure registration and authentication mechanisms for administrative users.
*   **Employee Registration & Data Handling**: Comprehensive functionalities for registering new employees, including their department, job position, and manager relationships.
*   **Database Integration**: Seamlessly integrates with MySQL databases using `mysql2/promise` for efficient and asynchronous data operations.
*   **Secure Configuration**: Utilizes environment variables (`dotenv`) to manage sensitive database credentials, enhancing security and deployment flexibility.
*   **RESTful API Endpoints**: Provides well-defined API endpoints for various operations, enabling easy integration with frontend applications or other services.

## Technologies Used

*   **Language**: JavaScript
*   **Runtime**: Node.js
*   **Database**: MySQL (via `mysql2/promise`)
*   **Other Tools**: `dotenv` for environment variable management

## Prerequisites

Before you begin, ensure you have the following installed on your system:

*   **Node.js**: [LTS version recommended](https://nodejs.org/en/download/)
*   **npm**: Node Package Manager (comes with Node.js)
*   **MySQL Database**: A running MySQL server instance.

## Installation & Setup Instructions

Follow these steps to get the Employee Management System up and running on your local machine:

1.  **Clone the Repository**:

    ```bash
    git clone https://github.com/kenanboracic4/employee-management-system.git
    cd employee-management-system/backend
    ```

2.  **Install Dependencies**:

    Navigate to the `backend` directory and install all required Node.js packages:

    ```bash
    npm install
    ```

3.  **Database Setup**:

    *   Create a new MySQL database for the project (e.g., `employee_db`).
    *   Based on the `dao` implementations, you will need the following tables. You can create them manually or use an ORM/migration tool (not provided in this repository structure):

        ```sql
        -- Example schema (adjust as needed based on full application logic)

        CREATE TABLE IF NOT EXISTS admin_user (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL
        );

        CREATE TABLE IF NOT EXISTS ODJELJENJE (
            sifra VARCHAR(50) PRIMARY KEY,
            naziv VARCHAR(255) NOT NULL UNIQUE
        );

        CREATE TABLE IF NOT EXISTS RADNO_MJESTO (
            sifra VARCHAR(50) PRIMARY KEY,
            naziv VARCHAR(255) NOT NULL UNIQUE
        );

        CREATE TABLE IF NOT EXISTS RADNIK (
            jmbg VARCHAR(13) PRIMARY KEY,
            sifra_radnika VARCHAR(50) NOT NULL UNIQUE,
            ime VARCHAR(255),
            prezime VARCHAR(255),
            datum_rodjenja DATE,
            -- Add other employee specific fields here
            sifra_odjeljenja VARCHAR(50),
            sifra_radnog_mjesta VARCHAR(50),
            rukovodilac_jmbg VARCHAR(13), -- Self-referencing foreign key for manager
            FOREIGN KEY (sifra_odjeljenja) REFERENCES ODJELJENJE(sifra),
            FOREIGN KEY (sifra_radnog_mjesta) REFERENCES RADNO_MJESTO(sifra),
            FOREIGN KEY (rukovodilac_jmbg) REFERENCES RADNIK(jmbg)
        );
        ```

4.  **Environment Variables Configuration**:

    Create a `.env` file in the `backend/` directory and add your database connection details:

    ```ini
    DB_HOST=localhost
    DB_USER=your_mysql_username
    DB_PASSWORD=your_mysql_password
    DB_NAME=employee_db
    ```

    *Replace `your_mysql_username` and `your_mysql_password` with your actual MySQL credentials.*

5.  **Start the Server**:

    Run the Node.js server using:

    ```bash
    node server.js
    # Or if a 'start' script is configured in package.json:
    # npm start
    ```

    The server should now be running, typically on `http://localhost:3000` (or another port as configured in `server.js`).

## Usage Examples & API Documentation

The Employee Management System provides the following RESTful API endpoints:

**Base URL**: `http://localhost:3000` (or your configured port)

### 1. Admin Endpoints

#### `POST /api/admin/register`

Registers a new administrator user.

*   **Request Body**:
    ```json
    {
        "username": "newadmin",
        "password": "securepassword123"
    }
    ```
*   **Response**:
    *   `200 OK` (or other status based on implementation) with registration details.

#### `POST /api/admin/login`

Authenticates an administrator user.

*   **Request Body**:
    ```json
    {
        "username": "admin_user",
        "password": "securepassword123"
    }
    ```
*   **Response**:
    *   `200 OK` if authentication is successful, possibly with admin details or a token.
    *   `401 Unauthorized` or `404 Not Found` if credentials are incorrect.

### 2. Employee Endpoints

#### `POST /api/employee/register`

Registers a new employee, including their department, job position, and optional manager.

*   **Request Body**:
    ```json
    {
        "departmentId": "HR001",
        "departmentName": "Human Resources",
        "jobPositionId": "HRM001",
        "jobDescription": "HR Manager",
        "managerId": null,                 
        "jmbg": "1234567890123",          
        "sifra_radnika": "EMP001",        
        "ime": "John",
        "prezime": "Doe",
        "datum_rodjenja": "1990-01-15",
        "adresa": "123 Main St",
        "telefon": "555-1234",
        "email": "john.doe@example.com",
        "datum_zaposlenja": "2023-01-01",
        "plata": 50000,
        "aktivan": true
    }
    ```
    *Note: `managerId` should be the `jmbg` of an existing employee who is the manager.*
*   **Response**:
    *   `201 Created` with success message and registered employee data.
    *   `500 Internal Server Error` if an error occurs during registration.

## Configuration Options

All critical configuration for the application, especially database connection details, is managed through environment variables loaded from the `.env` file.

*   `DB_HOST`: The hostname or IP address of your MySQL database server.
*   `DB_USER`: The username for connecting to your MySQL database.
*   `DB_PASSWORD`: The password for connecting to your MySQL database.
*   `DB_NAME`: The name of the database to connect to.

Ensure these variables are correctly set in your `.env` file to establish a successful database connection.

## Contributing Guidelines

We welcome contributions to the Employee Management System! To contribute:

1.  **Fork** the repository.
2.  **Clone** your forked repository to your local machine.
3.  **Create a new branch** for your feature or bug fix: `git checkout -b feature/your-feature-name` or `bugfix/issue-description`.
4.  **Implement** your changes, ensuring code quality and adherence to existing style.
5.  **Test** your changes thoroughly.
6.  **Commit** your changes with a clear and concise message: `git commit -m "feat: Add new feature for X"`
7.  **Push** your branch to your forked repository: `git push origin feature/your-feature-name`
8.  **Open a Pull Request** against the `main` branch of the original repository.

## License Information

This project is currently unlicensed. Please contact the repository owner for licensing information.

## Acknowledgments

Special thanks to all contributors and the developers of the open-source tools and libraries that made this project possible.
