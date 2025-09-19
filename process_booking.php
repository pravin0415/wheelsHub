<?php
require 'db.php';

// Start session to get user information
session_start();

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    header('Location: login.html?error=Please login to make a booking');
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Validate required fields
    $required_fields = [
        'car',
        'pickup-location',
        'pickup-date',
        'pickup-time',
        'drop-date',
        'drop-time',
        'payment',
        'fare'
    ];

    foreach ($required_fields as $field) {
        if (empty($_POST[$field])) {
            header('Location: booking.html?error=Please fill all required fields');
            exit();
        }
    }

    // Validate date range
    $pickupDate = new DateTime($_POST['pickup-date']);
    $dropDate = new DateTime($_POST['drop-date']);

    if ($dropDate < $pickupDate) {
        header('Location: booking.html?error=Drop date must be after pickup date');
        exit();
    }

    // Get form data
    $user_id = $_SESSION['user_id'];
    $car_name = trim($_POST['car']);
    $pickup_location = trim($_POST['pickup-location']);
    $pickup_date = trim($_POST['pickup-date']);
    $pickup_time = trim($_POST['pickup-time']);
    $drop_date = trim($_POST['drop-date']);
    $drop_time = trim($_POST['drop-time']);
    $payment_method = trim($_POST['payment']);
    $fare = trim($_POST['fare']);

    // Payment details based on method
    $card_number = '';
    $cvv = '';
    $upi_id = '';

    if ($payment_method === 'credit' || $payment_method === 'debit') {
        if (empty($_POST['card-number']) || empty($_POST['cvv'])) {
            header('Location: booking.html?error=Please enter card details');
            exit();
        }
        $card_number = trim($_POST['card-number']);
        $cvv = trim($_POST['cvv']);
    } elseif ($payment_method === 'upi') {
        if (empty($_POST['upi-id'])) {
            header('Location: booking.html?error=Please enter UPI ID');
            exit();
        }
        $upi_id = trim($_POST['upi-id']);
    }

    try {
        // Insert booking into database
        $stmt = $pdo->prepare("
            INSERT INTO bookings (
                user_id, car_name, pickup_location, pickup_date, pickup_time,
                drop_date, drop_time, payment_method, card_number, cvv, upi_id, fare
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");

        $stmt->execute([
            $user_id,
            $car_name,
            $pickup_location,
            $pickup_date,
            $pickup_time,
            $drop_date,
            $drop_time,
            $payment_method,
            $card_number,
            $cvv,
            $upi_id,
            $fare
        ]);

        // Get the booking ID
        $booking_id = $pdo->lastInsertId();

        // Redirect to confirmation page
        header("Location: booking_confirmation.php?id=$booking_id");
        exit();
    } catch (PDOException $e) {
        // Log error and redirect
        error_log("Booking error: " . $e->getMessage());
        header('Location: booking.html?error=Failed to process booking. Please try again.');
        exit();
    }
} else {
    // Not a POST request, redirect to booking page
    header('Location: booking.html');
    exit();
}
