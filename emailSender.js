// emailSender.js

const nodemailer = require('nodemailer');

// 1️⃣ Create transporter using Mailtrap credentials
const transporter = nodemailer.createTransport({
  host: 'sandbox.smtp.mailtrap.io',
  port: 2525, // You can also use 587, but 2525 is Mailtrap’s default
  auth: {
    user: '044ce033b4d933',
    pass: 'afea43071b2096' 
  },
secure: false, // STARTTLS will be used if false and port is 587 or 2525
  tls: {
    rejectUnauthorized: false
  }
});

// 2️⃣ Define email content
const mailOptions = {
  from: '"Uplyfted Team 💖" <uplyfted@yourdomain.com',
  to: 'test@uplyfted.dev',
  subject: 'Welcome to Uplyfted!',
  text: 'You’re officially part of the movement. Let’s build something beautiful together!',
  html: `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2 style="color: #e91e63;">Welcome to <em>Uplyfted</em> 💖</h2>
      <p>You’re officially part of the movement. Let’s build something beautiful together!</p>
      <p style="font-size: 0.9em; color: #555;">Sent with love from your dev vault ✨</p>
    </div>
  `
};

// 3️⃣ Send the email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error('❌ Email failed to send:', error);
  } else {
    console.log('✅ Email sent successfully:', info.response);
  }
});
