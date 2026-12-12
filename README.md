# Expense Tracker CLI

A simple and beginner-friendly command-line Expense Tracker built with
**Node.js**. This application helps users manage their daily expenses directly
from the terminal. It supports adding, updating, deleting, and viewing expenses,
along with generating expense summaries.

## Project Reference

- **Roadmap.sh Project:** https://roadmap.sh/projects/expense-tracker

## Features

- **Add Expenses:** Add expenses with a description, amount, and category.
- **Update Expenses:** Modify existing expense details.
- **Delete Expenses:** Remove expenses using their unique ID.
- **List Expenses:** View all recorded expenses.
- **Expense Summary:** Calculate total expenses.
- **Monthly Summary:** View expenses for a specific month of the current year.
- **Category Filtering:** Filter expenses by category.
- **CSV Export:** Export expense records to a CSV file.
- **Data Persistence:** Store expense records in a JSON file.
- **Input Validation:** Handle invalid amounts and expense IDs.

## Technologies Used

- JavaScript
- Node.js
- JSON
- Node.js File System (`fs`) module

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd expense-tracker
```

### 3. Run the application

```bash
node expense-tracker.js help
```

## Available Commands

| Command                | Description                 |
| ---------------------- | --------------------------- |
| `add`                  | Add a new expense           |
| `update`               | Update an existing expense  |
| `delete`               | Delete an expense           |
| `list`                 | Display all expenses        |
| `list --category Food` | Filter expenses by category |
| `summary`              | Display total expenses      |
| `summary --month 8`    | Display August expenses     |
| `export`               | Export expenses to CSV      |
| `help`                 | Display available commands  |

## Usage Examples

### Add an Expense

```bash
node expense-tracker.js add --description "Lunch" --amount 20 --category Food
```

### View All Expenses

```bash
node expense-tracker.js list
```

### Update an Expense

```bash
node expense-tracker.js update --id 1 --amount 25
```

### Delete an Expense

```bash
node expense-tracker.js delete --id 1
```

### View Total Expenses

```bash
node expense-tracker.js summary
```

### View Monthly Expenses

```bash
node expense-tracker.js summary --month 8
```

### Filter Expenses by Category

```bash
node expense-tracker.js list --category Food
```

### Export Expenses to CSV

```bash
node expense-tracker.js export
```

## Data Storage

All expense records are stored locally in `expenses.json`.

The application automatically creates and updates this file whenever an expense
is added, modified, or deleted.

## Project Structure

```text
expense-tracker/
│
├── expense-tracker.js
├── package.json
├── expenses.json
├── expenses.csv
└── README.md
```

## Learning Objectives

This project was developed to practice:

- Node.js fundamentals
- Command-line argument handling
- File system operations
- JSON data management
- JavaScript functions and arrays
- Error handling and input validation

## License

This project is open-source and available for educational purposes.
