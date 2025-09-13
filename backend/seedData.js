import mongoose from 'mongoose';
import Notification from './models/Notification.js';
import connectDB from './config/database.js';

const sampleNotifications = [
  {
    title: "Hearing Scheduled for Case #2024-001",
    message: "A court hearing has been scheduled for Monday, December 18, 2024 at 10:00 AM. Please ensure all documents are submitted 24 hours prior.",
    type: "hearing",
    priority: "high",
    caseNumber: "2024-001",
    recipientEmail: "lawyer@example.com",
    scheduledDate: new Date("2024-12-18T10:00:00Z"),
    status: "unread"
  },
  {
    title: "Document Submission Required",
    message: "Please submit the witness statements for Case #2024-002 by end of business tomorrow.",
    type: "document",
    priority: "urgent",
    caseNumber: "2024-002",
    recipientEmail: "client@example.com",
    status: "unread"
  },
  {
    title: "Payment Confirmation",
    message: "Court fees payment of $500 has been successfully processed for Case #2024-003.",
    type: "payment",
    priority: "medium",
    caseNumber: "2024-003",
    recipientEmail: "admin@example.com",
    status: "read"
  },
  {
    title: "Case Update: Settlement Offer",
    message: "The opposing party has made a settlement offer of $25,000. Please review and respond within 5 business days.",
    type: "case_update",
    priority: "high",
    caseNumber: "2024-004",
    recipientEmail: "lawyer@example.com",
    status: "unread"
  },
  {
    title: "Court Holiday Notice",
    message: "Please note that the court will be closed on December 25-26, 2024 for Christmas holidays. No hearings will be conducted.",
    type: "general",
    priority: "low",
    recipientEmail: "all@example.com",
    status: "read"
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing notifications
    await Notification.deleteMany({});
    console.log('Cleared existing notifications');
    
    // Insert sample data
    const notifications = await Notification.insertMany(sampleNotifications);
    console.log(`✅ Inserted ${notifications.length} sample notifications`);
    
    // Display inserted data
    notifications.forEach((notification, index) => {
      console.log(`${index + 1}. ${notification.title} (${notification.type} - ${notification.priority})`);
    });
    
    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();