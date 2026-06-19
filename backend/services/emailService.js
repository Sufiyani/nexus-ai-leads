import nodemailer from 'nodemailer';

export const sendNotificationEmail = async (leadData, classification) => {
  try {
    const userEmail = process.env.EMAIL_USER;
    const userPass = process.env.EMAIL_PASS;
    const recipientEmail = process.env.COMPANY_EMAIL;

    if (!userEmail || !userPass || !recipientEmail) {
      console.warn('Email credentials not fully configured. Skipping email notification.');
      return;
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: userEmail,
        pass: userPass
      }
    });

    const mailOptions = {
      from: userEmail,
      to: recipientEmail,
      subject: `New Lead Alert: ${classification.score} - ${leadData.name}`,
      text: `
        A new project inquiry has been received and classified as ${classification.score}.
        
        AI Reasoning: ${classification.reason}
        
        Lead Details:
        - Name: ${leadData.name}
        - Email: ${leadData.email}
        - Budget: ${leadData.budget}
        - Timeline: ${leadData.timeline}
        - Project Details: ${leadData.projectDetails}
        
        Please check your dashboard for more details.
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Notification email sent successfully.');
  } catch (error) {
    console.error('Error sending email:', error);
  }
};
