<?php
require 'db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $name = trim($_POST['name']);
    $email = trim($_POST['email']);
    $subject = trim($_POST['subject']);
    $message = trim($_POST['message']);

    // Validate inputs
    if (empty($name) || empty($email) || empty($subject) || empty($message)) {
        header('Location: index.html?contact_error=Please fill all required fields');
        exit();
    }

    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        header('Location: index.html?contact_error=Please enter a valid email');
        exit();
    }

    // Insert contact message
    $stmt = $pdo->prepare('INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)');
    $stmt->execute([$name, $email, $subject, $message]);

    // Redirect with success message
    header('Location: index.html?contact_success=Thank you for your message! We will get back to you soon.');
    exit();
} else {
    // Not a POST request, redirect to home
    header('Location: index.html');
    exit();
}
try {
    $stmt = $pdo->prepare('INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)');
    $stmt->execute([$name, $email, $subject, $message]);
} catch (PDOException $e) {
    error_log("Contact Form Error: " . $e->getMessage());
    header('Location: index.html?contact_error=Database error occurred');
    exit();
}
