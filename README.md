# RecallUp – Smart Quiz & Examination Reviewer
**Learn it. Recall it. Master it.**

RecallUp is a study and examination reviewer where you can create your own question bank, practise questions in random order, and retry questions you answer incorrectly.

## What can you do with RecallUp?

- Create categories for your subjects or topics.
- Add, edit, and delete questions.
- Add correct answers and optional explanations.
- Start a randomized study session.
- Retry questions until you answer them correctly.
- View your study history and performance.
- Manage user accounts if you have an administrator account.

## Before you start

Install these programs on your computer:

- **Java JDK 25 LTS**
- **Maven**
- **Node.js and npm**
- **MySQL Server**
- **Visual Studio Code** or another code editor

You will also need the RecallUp project folder.

## Set up RecallUp

Follow these steps in order. You only need to do the setup steps the first time.

### Step 1: Open the project

Open the extracted `RecallUp` folder in Visual Studio Code.

The folder should contain:

```text
RecallUp/
├── backend/
├── frontend/
├── database/
├── docs/
└── README.md
```

### Step 2: Create the database

1. Open MySQL Workbench.
2. Open a new SQL tab.
3. Run this command:

```sql
CREATE DATABASE recallup;
```

4. Click the lightning bolt to execute it.

### Step 3: Set your MySQL password

Open this file:

```text
backend/src/main/resources/application.properties
```

Find the database username and password settings. Update them to match your local MySQL account.

For example:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

Replace `YOUR_MYSQL_PASSWORD` with your actual MySQL password. If your MySQL account has no password, leave the value empty.

**Important:** Keep your real passwords and private JWT secret out of GitHub. Use local settings for your own computer.

## Run RecallUp

You need **two terminals** open: one for the backend and one for the frontend.

### Step 4: Start the backend

In the first terminal, run:

```bash
cd backend
mvn spring-boot:run
```

Wait for Spring Boot to finish starting. The backend runs at:

```text
http://localhost:8080
```

Keep this terminal open while using RecallUp.

### Step 5: Start the frontend

Open a second terminal and run:

```bash
cd frontend
npm install
npm run dev
```

When Vite starts, open this address in your browser:

```text
http://localhost:5173
```

You should now see RecallUp.

## Use RecallUp

1. Choose **Register** to create an account.
2. Log in using your account.
3. Open **Question bank**.
4. Create a category, such as Mathematics or Science.
5. Add questions, their correct answers, and optional explanations.
6. Open **Study session** and choose a category, or practise all questions.
7. Type your answer and submit it.
8. Correct answers leave the session queue. Incorrect answers return later so you can try again.
9. Open **Reports** to review your study history.

## Administrator account (optional)

New accounts are created with the regular `USER` role.

If you are setting up a local demonstration and need an administrator account:

1. Register the account in RecallUp first.
2. Open MySQL Workbench.
3. Run the following SQL, replacing the email with the account you registered:

```sql
USE recallup;

UPDATE users
SET role = 'ADMIN'
WHERE email = 'your-email@example.com';
```

4. Sign out of RecallUp.
5. Log in again.

The **Admin users** page should now be available.

Only do this on your own development database or when you are authorized to manage the application.

## If something does not work

- **The backend will not start:** Check that Java 25 and Maven are installed, and confirm your MySQL server is running.
- **Database connection error:** Check the database name, username, and password in `application.properties`.
- **The website will not open:** Make sure the frontend terminal is running `npm run dev`.
- **The website cannot connect to the backend:** Make sure the backend is running on port `8080`.
- **A command is not recognized:** Check that the required program is installed and available in your system PATH.

If you change backend code, stop the backend with `Ctrl + C` and start it again. If you change frontend code, Vite normally refreshes the page automatically.

## Project folders

| Folder | What it contains |
| ------ | ---------------- |
| `backend/` | Java Spring Boot API and application logic |
| `frontend/` | React website and user interface |
| `database/` | Database-related files |
| `docs/` | Supporting project documents and API collection |

## Technology used

- Java 25 LTS
- Spring Boot
- React
- Vite
- Tailwind CSS
- MySQL
- Spring Security and JWT

## Notes

- RecallUp is an academic application development project.
- Study sessions currently use an in-memory question queue. Restarting the backend may interrupt an active session.
- Answers are checked using normalized exact matching. The application does not currently use AI or fuzzy matching to judge answers.
- This project is intended for learning and demonstration, not production deployment.

## Upload the project to GitHub

If you are using **GitHub Desktop**:

1. Open GitHub Desktop and sign in.
2. Select **File → Add Local Repository**.
3. Choose your existing `RecallUp` project folder.
4. If GitHub Desktop says the folder is not a Git repository, choose the option to create a repository there. Do not create a second `RecallUp` folder inside your project.
5. Review the files shown in the Changes tab.
6. Make sure you have not included real passwords, private JWT secrets, `node_modules`, or build output.
7. Enter a summary such as `Initial RecallUp project`.
8. Select **Commit to main**.
9. Select **Publish repository** and follow the prompts.

After making future changes, open GitHub Desktop, review the changes, commit them, and select **Push origin** to upload them.
