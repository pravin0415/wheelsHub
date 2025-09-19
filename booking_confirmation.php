<?php
require 'db.php';

// Start session
session_start();

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    header('Location: login.html');
    exit();
}

// Get booking ID from URL
if (!isset($_GET['id'])) {
    header('Location: booking.html');
    exit();
}

$booking_id = $_GET['id'];
$user_id = $_SESSION['user_id'];

try {
    // Get booking details
    $stmt = $pdo->prepare("
        SELECT * FROM bookings 
        WHERE id = ? AND user_id = ?
    ");
    $stmt->execute([$booking_id, $user_id]);
    $booking = $stmt->fetch();

    if (!$booking) {
        header('Location: booking.html?error=Booking not found');
        exit();
    }
} catch (PDOException $e) {
    header('Location: booking.html?error=Failed to retrieve booking details');
    exit();
}

?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Confirmation - WheelsHub</title>
    <link rel="stylesheet" href="styles.css">
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f8f9fa;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
        }

        .confirmation-container {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
            max-width: 600px;
            width: 100%;
        }

        h1 {
            color: #007bff;
            text-align: center;
        }

        .booking-details {
            margin-top: 20px;
        }

        .detail-row {
            display: flex;
            margin-bottom: 10px;
            padding-bottom: 10px;
            border-bottom: 1px solid #eee;
        }

        .detail-label {
            font-weight: bold;
            width: 150px;
        }

        .btn-print {
            display: block;
            margin: 20px auto 0;
            padding: 10px 20px;
            background-color: #007bff;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }

        .btn-print:hover {
            background-color: #0056b3;
        }
    </style>
</head>

<body>
    <div class="confirmation-container">
        <h1>Booking Confirmed!</h1>
        <p style="text-align: center; color: green;">Thank you for your booking with WheelsHub</p>

        <div class="booking-details">
            <div class="detail-row">
                <span class="detail-label">Booking ID:</span>
                <span><?php echo htmlspecialchars($booking['id']); ?></span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Car:</span>
                <span><?php echo htmlspecialchars($booking['car_name']); ?></span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Pickup Location:</span>
                <span><?php echo htmlspecialchars(ucfirst($booking['pickup_location'])); ?></span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Pickup Date/Time:</span>
                <span>
                    <?php echo htmlspecialchars(date('M j, Y', strtotime($booking['pickup_date']))); ?>
                    at <?php echo htmlspecialchars(date('g:i A', strtotime($booking['pickup_time']))); ?>
                </span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Drop-off Date/Time:</span>
                <span>
                    <?php echo htmlspecialchars(date('M j, Y', strtotime($booking['drop_date']))); ?>
                    at <?php echo htmlspecialchars(date('g:i A', strtotime($booking['drop_time']))); ?>
                </span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Total Fare:</span>
                <span>Rs. <?php echo htmlspecialchars(number_format($booking['fare'], 2)); ?></span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Payment Method:</span>
                <span><?php echo htmlspecialchars(ucfirst($booking['payment_method'])); ?></span>
            </div>
        </div>

        <button class="btn-print" onclick="window.print()">Print Confirmation</button>
        <a href="index.html" style="display: block; text-align: center; margin-top: 15px;">Back to Home</a>
    </div>
</body>

</html>