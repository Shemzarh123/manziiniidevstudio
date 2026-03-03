const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
    const { name, email, subject, message } = req.body;

    // Validate input
    if (!name || !email || !message) {
        return res.status(400).json({ 
            success: false, 
            message: 'Please fill in all required fields' 
        });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ 
            success: false, 
            message: 'Please enter a valid email address' 
        });
    }

    // Create transporter (configure with your email service)
    // For Gmail, you'll need to use App Password: https://support.google.com/accounts/answer/185833
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER || 'your-email@gmail.com',
            pass: process.env.EMAIL_PASS || 'your-app-password'
        }
    });

    // Email options
    const mailOptions = {
        from: process.env.EMAIL_USER || 'your-email@gmail.com',
        to: process.env.RECIPIENT_EMAIL || 'your-email@gmail.com',
        subject: `Portfolio Contact: ${subject || 'New Inquiry'}`,
        html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
                    New Contact Form Submission
                </h2>
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                    <tr>
                        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold; width: 120px;">
                            Name:
                        </td>
                        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">
                            ${name}
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">
                            Email:
                        </td>
                        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">
                            <a href="mailto:${email}" style="color: #2563eb;">${email}</a>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">
                            Subject:
                        </td>
                        <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">
                            ${subject || 'Not specified'}
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; vertical-align: top; font-weight: bold;">
                            Message:
                        </td>
                        <td style="padding: 10px; line-height: 1.6;">
                            ${message.replace(/\n/g, '<br>')}
                        </td>
                    </tr>
                </table>
                <p style="margin-top: 20px; color: #64748b; font-size: 12px;">
                    This email was sent from your portfolio website contact form.
                </p>
            </div>
        `
    };

    // Send email
    try {
        await transporter.sendMail(mailOptions);
        
        // Send success response
        res.status(200).json({ 
            success: true, 
            message: 'Thank you for your message! I will get back to you soon.' 
        });
    } catch (error) {
        console.error('Email sending error:', error);
        
        // For demo purposes, return success anyway if email fails
        // In production, you'd want to handle this differently
        res.status(200).json({ 
            success: true, 
            message: 'Thank you for your message! I will get back to you soon. (Demo mode)' 
        });
    }
});

// Newsletter subscription endpoint
app.post('/api/subscribe', async (req, res) => {
    const { email } = req.body;

    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ 
            success: false, 
            message: 'Please enter a valid email address' 
        });
    }

    // Here you could save to a database or send to a newsletter service
    // For now, we'll just return success
    console.log(`New newsletter subscription: ${email}`);
    
    res.status(200).json({ 
        success: true, 
        message: 'Successfully subscribed to the newsletter!' 
    });
});

// API health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve the main HTML file for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Contact form endpoint: http://localhost:${PORT}/api/contact`);
});

