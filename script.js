let users = [];
let currentUser = null;
let transactions = [];

// SCROLL
function scrollToSection() {
  document.getElementById("overview").scrollIntoView({ behavior: "smooth" });
}

// FEATURE NAVIGATION
function goToFeature(type) {
  let target;

  if (type === 'login') target = document.getElementById("loginPanel");
  if (type === 'budget') target = document.getElementById("budgetPanel");
  if (type === 'send') target = document.getElementById("transactionPanel");

  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

// USER
function registerUser(email, password) {
  users.push({ email, password, balance: 0 });
  alert("Registered!");
}

function loginUser(email, password) {
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    currentUser = user;
    document.getElementById("status").innerText = "Logged in as: " + email;
  } else {
    alert("Invalid login");
  }
}

function logoutUser() {
  currentUser = null;
  document.getElementById("status").innerText = "Not logged in";
}

// BUDGET
function autoAllocate(amount) {
  if (!currentUser) return alert("Login first");

  currentUser.balance += amount;

  let needs = amount * 0.5;
  let wants = amount * 0.3;
  let savings = amount * 0.2;

  alert(`Needs: ${needs}\nWants: ${wants}\nSavings: ${savings}`);
}

function viewBudgetSummary() {
  if (!currentUser) return alert("Login first");

  alert("Balance: " + currentUser.balance);
}

// TRANSACTION
function sendMoney(receiverEmail, amount) {
  if (!currentUser) return alert("Login first");

  const receiver = users.find(u => u.email === receiverEmail);

  if (!receiver) return alert("Receiver not found");

  currentUser.balance -= amount;
  receiver.balance += amount;

  transactions.push({ from: currentUser.email, to: receiverEmail, amount });

  alert("Money sent!");
}

function viewTransactionHistory() {
  console.log(transactions);
  alert("Check console (F12)");
}