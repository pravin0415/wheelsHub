<?php
require 'db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $full_name = trim($_POST['full-name']);
    $email = trim($_POST['email']);
    $password = trim($_POST['password']);
    $confirm_password = trim($_POST['confirm-password']);

    // Validate inputs
    if (empty($full_name) || empty($email) || empty($password) || empty($confirm_password)) {
        header('Location: signup.html?error=Please fill all required fields');
        exit();
    }

    if ($password !== $confirm_password) {
        header('Location: signup.html?error=Passwords do not match');
        exit();
    }

    if (strlen($password) < 6) {
        header('Location: signup.html?error=Password must be at least 6 characters');
        exit();
    }

    // Check if email already exists
    $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ?');
    $stmt->execute([$email]);
    if ($stmt->rowCount() > 0) {
        header('Location: signup.html?error=Email already exists');
        exit();
    }

    // Hash password
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    // Insert user
    $stmt = $pdo->prepare('INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)');
    $stmt->execute([$full_name, $email, $hashed_password]);

    // Redirect to login page with success message
    header('Location: login.html?success=Registration successful. Please login.');
    exit();
} else {
    // Not a POST request, redirect to signup
    header('Location: signup.html');
    exit();
}
