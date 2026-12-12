#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "expenses.json");

function loadExpenses() {
  if (!fs.existsSync(DATA_FILE)) return [];
  try {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    if (!Array.isArray(data)) throw new Error("Invalid data format.");
    return data;
  } catch (error) {
    console.error("Error reading expenses.json:", error.message);
    process.exit(1);
  }
}

function saveExpenses(expenses) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(expenses, null, 2));
}

function getOption(args, option) {
  const index = args.indexOf(option);
  if (index === -1 || index + 1 >= args.length) return undefined;
  return args[index + 1];
}

function money(amount) {
  return `$${Number(amount).toFixed(2).replace(/\.00$/, "")}`;
}

function today() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function nextId(expenses) {
  return expenses.reduce((max, expense) => Math.max(max, expense.id), 0) + 1;
}

function addExpense(args) {
  const description = getOption(args, "--description");
  const amountText = getOption(args, "--amount");
  const category = getOption(args, "--category") || "Other";
  const amount = Number(amountText);

  if (!description || !description.trim()) {
    console.error('Error: provide a description using --description "Lunch".');
    process.exitCode = 1;
    return;
  }
  if (amountText === undefined || !Number.isFinite(amount) || amount <= 0) {
    console.error("Error: amount must be a valid number greater than zero.");
    process.exitCode = 1;
    return;
  }

  const expenses = loadExpenses();
  const expense = {
    id: nextId(expenses),
    date: today(),
    description: description.trim(),
    amount: Number(amount.toFixed(2)),
    category: category.trim()
  };

  expenses.push(expense);
  saveExpenses(expenses);
  console.log(`Expense added successfully (ID: ${expense.id})`);
}

function listExpenses(args) {
  let expenses = loadExpenses();
  const category = getOption(args, "--category");

  if (category) {
    expenses = expenses.filter(
      expense => expense.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (expenses.length === 0) {
    console.log("No expenses found.");
    return;
  }

  console.log(
    "ID".padEnd(5) +
    "Date".padEnd(13) +
    "Description".padEnd(22) +
    "Category".padEnd(16) +
    "Amount"
  );
  console.log("-".repeat(68));

  for (const expense of expenses) {
    console.log(
      String(expense.id).padEnd(5) +
      expense.date.padEnd(13) +
      expense.description.slice(0, 20).padEnd(22) +
      expense.category.slice(0, 14).padEnd(16) +
      money(expense.amount)
    );
  }
}

function updateExpense(args) {
  const id = Number(getOption(args, "--id"));
  if (!Number.isInteger(id) || id <= 0) {
    console.error("Error: provide a valid expense ID using --id.");
    process.exitCode = 1;
    return;
  }

  const expenses = loadExpenses();
  const expense = expenses.find(item => item.id === id);

  if (!expense) {
    console.error(`Error: expense with ID ${id} was not found.`);
    process.exitCode = 1;
    return;
  }

  const description = getOption(args, "--description");
  const amountText = getOption(args, "--amount");
  const category = getOption(args, "--category");

  if (description !== undefined) {
    if (!description.trim()) {
      console.error("Error: description cannot be empty.");
      process.exitCode = 1;
      return;
    }
    expense.description = description.trim();
  }

  if (amountText !== undefined) {
    const amount = Number(amountText);
    if (!Number.isFinite(amount) || amount <= 0) {
      console.error("Error: amount must be a valid number greater than zero.");
      process.exitCode = 1;
      return;
    }
    expense.amount = Number(amount.toFixed(2));
  }

  if (category !== undefined) {
    if (!category.trim()) {
      console.error("Error: category cannot be empty.");
      process.exitCode = 1;
      return;
    }
    expense.category = category.trim();
  }

  saveExpenses(expenses);
  console.log(`Expense updated successfully (ID: ${id})`);
}

function deleteExpense(args) {
  const id = Number(getOption(args, "--id"));
  if (!Number.isInteger(id) || id <= 0) {
    console.error("Error: provide a valid expense ID using --id.");
    process.exitCode = 1;
    return;
  }

  const expenses = loadExpenses();
  const index = expenses.findIndex(expense => expense.id === id);

  if (index === -1) {
    console.error(`Error: expense with ID ${id} was not found.`);
    process.exitCode = 1;
    return;
  }

  expenses.splice(index, 1);
  saveExpenses(expenses);
  console.log("Expense deleted successfully");
}

function summaryExpenses(args) {
  const expenses = loadExpenses();
  const monthText = getOption(args, "--month");

  let selected = expenses;
  let heading = "Total expenses";

  if (monthText !== undefined) {
    const month = Number(monthText);
    if (!Number.isInteger(month) || month < 1 || month > 12) {
      console.error("Error: month must be a number from 1 to 12.");
      process.exitCode = 1;
      return;
    }

    const currentYear = new Date().getFullYear();
    selected = expenses.filter(expense => {
      const [year, expenseMonth] = expense.date.split("-").map(Number);
      return year === currentYear && expenseMonth === month;
    });

    const monthName = new Date(currentYear, month - 1, 1)
      .toLocaleString("en-US", { month: "long" });
    heading = `Total expenses for ${monthName}`;
  }

  const total = selected.reduce((sum, expense) => sum + expense.amount, 0);
  console.log(`${heading}: ${money(total)}`);
}

function exportCsv() {
  const expenses = loadExpenses();
  const escapeCsv = value => `"${String(value).replace(/"/g, '""')}"`;
  const rows = [
    ["ID", "Date", "Description", "Category", "Amount"],
    ...expenses.map(e => [e.id, e.date, e.description, e.category, e.amount])
  ];
  const csv = rows.map(row => row.map(escapeCsv).join(",")).join("\n");
  const output = path.join(__dirname, "expenses.csv");
  fs.writeFileSync(output, csv, "utf8");
  console.log(`Expenses exported successfully to ${output}`);
}

function showHelp() {
  console.log(`
Expense Tracker - command line expense manager

Commands:
  add --description "Lunch" --amount 20 [--category Food]
  update --id 1 [--description "Dinner"] [--amount 25] [--category Food]
  delete --id 1
  list [--category Food]
  summary
  summary --month 8
  export
  help

Examples:
  node expense-tracker.js add --description "Lunch" --amount 20 --category Food
  node expense-tracker.js list
  node expense-tracker.js update --id 1 --amount 25
  node expense-tracker.js summary --month 8
  node expense-tracker.js export
`);
}

function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  switch (command) {
    case "add": addExpense(args); break;
    case "update": updateExpense(args); break;
    case "delete": deleteExpense(args); break;
    case "list": listExpenses(args); break;
    case "summary": summaryExpenses(args); break;
    case "export": exportCsv(); break;
    case "help":
    case "--help":
    case undefined: showHelp(); break;
    default:
      console.error(`Unknown command: ${command}`);
      showHelp();
      process.exitCode = 1;
  }
}

main();
