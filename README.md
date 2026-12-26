# জনস্বর (JONOSHOR)

Jonoshor is a platform for reporting and tracking public-interest issues in Bangladesh.

## Requirements

- Java (JDK 25)
- Node.js 24 and npm
- MySQL Server

The backend uses Spring Boot and Maven. The frontend uses React, JavaScript (JS/JSX) and Vite. No IntelliJ IDEA or global Maven installation is required.

## Run the project on Linux

### 1. Clone the repository

```bash
git clone -b updates https://github.com/69Alamin/Jonossor.git
cd Jonossor
```

Skip this step if you already have the project.

### 2. Set up MySQL

If MySQL is not installed:

```bash
sudo apt update
sudo apt install mysql-server
```

Start MySQL:

```bash
sudo systemctl start mysql
```

For the first run, open MySQL:

```bash
sudo mysql
```

Create the database and a local database user:

```sql
CREATE DATABASE IF NOT EXISTS jonoshor CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'jonoshor'@'localhost' IDENTIFIED BY 'JonoshorDev@2026!';
GRANT ALL PRIVILEGES ON jonoshor.* TO 'jonoshor'@'localhost';
EXIT;
```

The database name is `jonoshor`, the MySQL username is `jonoshor`, and the password is `JonoshorDev@2026!`. These are public local-development credentials, not production credentials.

If you already have a database and working MySQL user, reuse them with your existing credentials. Hibernate creates the tables automatically and seeds the demo data on a fresh database.

### 3. Run the backend

Open a terminal in the project root (where `pom.xml` is located).

```bash
export JAVA_HOME="$(dirname "$(dirname "$(readlink -f "$(command -v javac)")")")"
export PATH="$JAVA_HOME/bin:$PATH"
export MAVEN_USER_HOME="$PWD/.maven-cache"

chmod +x mvnw

export SPRING_DATASOURCE_USERNAME=jonoshor
export SPRING_DATASOURCE_PASSWORD='JonoshorDev@2026!'

./mvnw -Dmaven.repo.local="$PWD/.maven-cache/repository" spring-boot:run
```

These environment variables match the MySQL user created in step 2; no backend files need to be modified. Maven downloads its dependencies into `.maven-cache/` inside the repository.

The backend runs at http://localhost:8080. Leave this terminal open.

### 4. Run the frontend

Open another terminal in the project root.

```bash
cd frontend
npm ci
npm run dev
```

Open **http://localhost:5173** in your browser.

Frontend dependencies are installed in `frontend/node_modules/`. Both the backend and frontend must be running.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@jonoshor.com | Admin@12345 |
| Verifier | verifier@jonoshor.com | Verifier@12345 |
| Citizen | citizen@jonoshor.com | Citizen@12345 |

These accounts are seeded automatically on a fresh database and are for local development only.
