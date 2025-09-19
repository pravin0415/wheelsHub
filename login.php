<?php
require 'db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $email = trim($_POST['username']);
    $password = trim($_POST['password']);

    // Validate inputs
    if (empty($email) || empty($password)) {
        header('Location: login.html?error=Please fill all required fields');
        exit();
    }

    // Check if user exists
    $stmt = $pdo->prepare('SELECT * FROM users WHERE email = ?');
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if (!$user) {
        header('Location: login.html?error=Invalid credentials');
        exit();
    }

    // Verify password
    if (!password_verify($password, $user['password'])) {
        header('Location: login.html?error=Invalid credentials');
        exit();
    }

    // Start session and store user data
    session_start();
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_email'] = $user['email'];
    $_SESSION['user_name'] = $user['full_name'];

    // Redirect to home page
    header('Location: index.html');
    exit();
} else {
    // Not a POST request, redirect to login
    header('Location: login.html');
    exit();
}
