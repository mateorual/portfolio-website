import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Example server route for a future Vercel/Node deployment.
// Static exports cannot run this file from app/api.
export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();
    console.log('Received form data:', { name, email, message });

    // Log email configuration
    console.log('Email configuration:', {
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: 'PASSWORD_HIDDEN'
      }
    });

    // Create a transporter using SMTP
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // Use TLS
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Send email
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'maruizal.syr@gmail.com',
      subject: `New contact form submission from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Message: ${message}
      `,
      html: `
        <h1>New contact form submission</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    console.log('Email sent successfully:', info.messageId);
    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error in API route:', error);
    return NextResponse.json({ message: 'Error sending email', error: String(error) }, { status: 500 });
  }
}
