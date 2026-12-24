# জনস্বর (JONOSHOR)

Jonoshor is a platform for documenting public-interest issues in Bangladesh. Citizens can submit issues, administrators can approve or reject them, and authorized users can update their status and timelines. The application supports Bangla and English. All seeded demo records are fictional.

## Tech stack

- Backend: Java 25, Spring Boot 4.2.0, Spring MVC, Spring Data JPA, Spring Security, Maven
- Frontend: React 19, JavaScript (.js and .jsx), Vite, React Router, React Bootstrap, i18next
- Database: MySQL
- Authentication: JWT and BCrypt

## Run locally on Linux

No IntelliJ IDEA or global Maven installation is required. The following instructions use Bash on Ubuntu.

### 1. Prerequisites

Install or have available:

- JDK 25 (including `javac`)
- Node.js 24 and npm
- MySQL Server
- Git, if cloning the repository

Verify the installed tools:

```bash
java -version
javac -version
node -v
npm -v
mysql --version
```

If MySQL is not installed, run:

```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl enable --now mysql
```

### 2. Get the project

If you already have the repository, skip cloning and open its root directory (the directory containing `pom.xml` and `mvnw`).

```bash
git clone -b updates https://github.com/69Alamin/Jonossor.git
cd Jonossor
```

The React frontend must be present in the `frontend/` directory.

### 3. Set up MySQL (first run only)

Ensure MySQL is running:

```bash
sudo systemctl start mysql
sudo mysql
```

In the MySQL prompt, create the database and a dedicated local development user. Replace `your-local-password` with your own password.

```sql
CREATE DATABASE IF NOT EXISTS jonoshor
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER 'jonoshor'@'localhost' IDENTIFIED BY 'your-local-password';
GRANT ALL PRIVILEGES ON jonoshor.* TO 'jonoshor'@'localhost';
EXIT;
```

If you already created a database and user, reuse them instead of running these statements again.

No SQL dump is required. Spring Boot uses Hibernate to create or update the tables automatically. When the user, issue and timeline tables are all empty, the application seeds demo accounts and fictional issues.

MySQL stores the database in its configured data directory (normally `/var/lib/mysql` on Ubuntu), not inside the repository. Maven and npm dependencies, however, will be installed inside the repository as shown below.

### 4. Start the Spring Boot backend

Open a terminal in the project root.

Set Java and configure the Maven wrapper to keep its downloads inside the repository:

```bash
export JAVA_HOME="$(dirname "$(dirname "$(readlink -f "$(command -v javac)")")")"
export PATH="$JAVA_HOME/bin:$PATH"
export MAVEN_USER_HOME="$PWD/.maven-cache"

chmod +x mvnw
./mvnw -version
```

Configure the database connection for this terminal. Use the password you chose in step 3:

```bash
export SPRING_DATASOURCE_URL='jdbc:mysql://localhost:3306/jonoshor'
export SPRING_DATASOURCE_USERNAME='jonoshor'
read -rsp 'MySQL password: ' SPRING_DATASOURCE_PASSWORD
echo
export SPRING_DATASOURCE_PASSWORD
```

For development, optionally set a personal JWT secret of at least 32 bytes. Use the same secret across restarts if existing login tokens need to remain valid. The application already has a development-only default; set a strong secret before deployment.

```bash
export JWT_SECRET="$(openssl rand -hex 32)"
```

Start the backend:

```bash
./mvnw -Dmaven.repo.local="$PWD/.maven-cache/repository" spring-boot:run
```

The first run downloads Maven and Java dependencies and may take several minutes. Hibernate SQL logs are normal. Once Spring Boot reports that the application has started, leave this terminal running.

Backend URL: **http://localhost:8080**

Test the public API from another terminal:

```bash
curl -i http://localhost:8080/api/issues
```

A successful response has HTTP status 200. Stop the backend with Ctrl+C.

Database configuration is in `src/main/resources/application.properties`. The environment variables above override the datasource settings without editing any Java or configuration files. They must be set again when opening a new backend terminal.

### 5. Start the React frontend

Keep the backend running. Open a second terminal in the project root:

```bash
cd frontend
npm ci
npm run dev
```

Open **http://localhost:5173** (or the local URL printed by Vite).

npm installs the frontend dependencies in `frontend/node_modules/`. Vite forwards requests beginning with `/api` to the Spring Boot backend at `http://localhost:8080`.

Use this frontend URL during React development. Changes to JavaScript, JSX and CSS are reflected automatically. Stop Vite with Ctrl+C.

## Demo accounts

These accounts are created automatically when the relevant database tables are all empty. Passwords are stored as BCrypt hashes.

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@jonoshor.com | `Admin@12345` |
| Verifier | verifier@jonoshor.com | `Verifier@12345` |
| Citizen | citizen@jonoshor.com | `Citizen@12345` |

Demo credentials are for local development only.

## Build the frontend for Spring Boot

To serve the new React frontend and API together from port 8080:

```bash
cd frontend
npm ci
npm run integrate
```

This builds the React application and copies its output into `src/main/resources/static/`. Restart the backend using step 4, then open http://localhost:8080. A separate Vite server is not needed for this built version.

Use `npm run build` if you only want to build the frontend into `frontend/dist/`.

## Run tests

Backend tests (from the project root, after setting the Java and Maven environment variables):

```bash
./mvnw -Dmaven.repo.local="$PWD/.maven-cache/repository" test
```

Frontend unit tests:

```bash
cd frontend
npm ci
npm run test:unit
```

Frontend browser tests:

```bash
npm run build
PLAYWRIGHT_BROWSERS_PATH="$PWD/.playwright-browsers" npx playwright install chromium
PLAYWRIGHT_BROWSERS_PATH="$PWD/.playwright-browsers" npm test
```

These browser tests use mocked API responses. Playwright may require additional system libraries on Linux.

## Troubleshooting

- **JAVA_HOME is not defined correctly:** repeat the Java environment setup in step 4 and check `./mvnw -version`.
- **Unknown database 'jonoshor':** create the MySQL schema in step 3.
- **Access denied for user:** check the username, password and MySQL privileges.
- **Cannot connect to MySQL:** run `sudo systemctl status mysql`.
- **Hibernate INSERT/SELECT logs appear and the terminal does not exit:** this is normal after successful startup. Spring Boot is a running server.
- **Frontend cannot load data:** verify that Spring Boot is running on port 8080 and open the Vite URL printed by npm.

## Project structure

```text
Jonossor/
├── frontend/                     # React frontend, components, pages and tests
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── src/
│   ├── main/
│   │   ├── java/                 # Spring Boot backend
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/           # Frontend served by Spring Boot
│   └── test/                     # Backend tests
├── docs/                         # Project diagrams
├── .mvn/                         # Maven wrapper configuration
├── mvnw
├── pom.xml
└── README.md
```

The original Spring Boot backend, database model, and REST API are unchanged.

Do not commit local dependencies, build caches, credentials or test artifacts. Add the following to `.gitignore` if not already present:

```gitignore
.maven-cache/
frontend/node_modules/
frontend/dist/
frontend/.playwright-browsers/
frontend/test-results/
frontend/playwright-report/
target/
.env
.env.local
```

## API

সব endpoint `/api`-এর নিচে JSON গ্রহণ/ফেরত দেয়। JWT প্রয়োজন এমন request-এ `Authorization: Bearer <token>` পাঠান।

| Method | Path | Access | কাজ |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Citizen নিবন্ধন; token ফেরত দেয় |
| POST | `/api/auth/login` | Public | Login; token ফেরত দেয় |
| GET | `/api/auth/me` | Authenticated | বর্তমান user |
| GET | `/api/issues?keyword=&district=&status=&type=&sort=newest&page=0&size=10` | Public | দৃশ্যমান ইস্যু খোঁজা ও pagination; sort `newest`, `oldest`, `longestUnresolved` |
| GET | `/api/issues/{id}` | Public/owner/admin | Issue details; pending/rejected issue-গুলো public নয় |
| POST | `/api/issues` | Authenticated | ইস্যু জমা; status `PENDING_APPROVAL` |
| PUT | `/api/issues/{id}` | Owner/admin | ইস্যু সম্পাদনা; owner কেবল pending/rejected অবস্থায় |
| DELETE | `/api/issues/{id}` | Admin | ইস্যু মুছে ফেলা; `204` |
| GET | `/api/issues/my` | Authenticated | বর্তমান user-এর জমা ইস্যু |
| GET | `/api/issues/{id}/timeline` | Public/authorized | Timeline entries |
| POST | `/api/issues/{id}/timeline` | Verifier/admin | অনুমোদিত ইস্যুতে manual timeline entry |
| GET | `/api/admin/issues/pending` | Admin | অনুমোদনের অপেক্ষায় থাকা ইস্যু |
| PUT | `/api/admin/issues/{id}/approve` | Admin | ইস্যু প্রকাশ |
| PUT | `/api/admin/issues/{id}/reject` | Admin | `{ "reason": "..." }` দিয়ে প্রত্যাখ্যান |
| PUT | `/api/admin/issues/{id}/status` | Admin/verifier | `{ "status": "UNDER_INVESTIGATION", "note": "..." }` দিয়ে বৈধ transition |
| GET | `/api/admin/stats` | Admin | Status ও type অনুযায়ী সংখ্যা |
| GET | `/api/meta/districts` | Public | 64 জেলার Bangla/English label ও সংরক্ষণের value |
| GET | `/api/meta/issue-types` | Public | চার issue type ও Bangla label |

সাধারণ error response: `{ "timestamp", "status", "error", "message", "path", "fieldErrors?" }`। Rate-limit হলে `429`, duplicate email হলে `409`, unauthenticated/unauthorized হলে JSON `401`/`403` ফেরত আসে। Citizen user 24 ঘণ্টায় সর্বোচ্চ 5টি ইস্যু জমা দিতে পারে।

## বর্তমান manual check list

এটি বর্তমানে থাকা API ও UI-র জন্য; verification/evidence upload, notifications, heatmap, AI, এবং user-facing issue edit/delete controls অন্তর্ভুক্ত নয়।

1. Database তৈরি করে অ্যাপ চালান; database খালি থাকলে তিনটি demo user, 12টি fictional issue এবং প্রতিটি issue-তে 2–5টি timeline entry দেখুন। আবার restart করে duplicate seed হচ্ছে কি না দেখুন।
2. Guest হিসেবে home page খুলুন: search, জেলা/status/type filter, sort, pagination, public issue details এবং timeline দেখুন। Pending/rejected issue public results-এ না থাকার বিষয়টি নিশ্চিত করুন।
3. Register করুন: invalid email, 8 অক্ষরের কম password, duplicate email এবং সফল CITIZEN account response পরীক্ষা করুন। Login ও `GET /api/auth/me` চালান; logout-এর পর protected page-এ গেলে login-এ ফেরত যাওয়া দেখুন।
4. Citizen হিসেবে valid issue জমা দিন: response `201` ও `PENDING_APPROVAL` হবে। `My Issues`-এ এটি দেখুন। Owner হিসেবে pending issue edit করুন; rejected issue edit করলে সেটি আবার approval queue-তে যায়। 24 ঘণ্টায় 5টি issue জমা দিয়ে 6-য় `429` পরীক্ষা করুন.
5. Admin হিসেবে pending issue approve করুন; status `REPORTED` ও auto timeline entry দেখুন. অন্য issue-কে কমপক্ষে 10-character reason দিয়ে reject করুন; My Issues-এ rejection reason দেখুন.
6. Verifier হিসেবে approved issue-তে manual timeline entry যোগ করুন. `REPORTED -> UNDER_INVESTIGATION`, `UNDER_INVESTIGATION -> IN_COURT/RESOLVED/STALLED`, `IN_COURT -> RESOLVED/STALLED`, এবং `STALLED -> UNDER_INVESTIGATION/IN_COURT` transition পরীক্ষা করুন; invalid transition `400` এবং resolved final থাকা নিশ্চিত করুন.
7. Admin হিসেবে pending queue, approve/reject modal, status/type stats, এবং admin-only delete API পরীক্ষা করুন. Verifier-এর admin-only route access `403`; unauthenticated protected request `401` JSON ফেরত দেয়.
8. Issue details page-এ category-specific fields, severity, unresolved days, chronological timeline, source links ও system tag দেখুন. Verifier/admin-এর timeline/status controls, citizen/guest-এর controls অনুপস্থিত থাকা নিশ্চিত করুন.
9. `javascript:`-এর মতো link এবং HTML-সদৃশ user text দিয়ে দেখুন যে link গ্রহণ/রেন্ডার নিরাপদ থাকে এবং user text markup হিসেবে কার্যকর হয় না.

Issue category edit করা হয় না: JPA SINGLE_TABLE entity-র discriminator subclass স্থির থাকে, তাই অন্য type-এ পরিবর্তন `400` দেয়।
