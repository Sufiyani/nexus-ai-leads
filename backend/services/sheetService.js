import { google } from 'googleapis';

export const appendToSheet = async (leadData, classification) => {
  try {
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;
    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

    if (!spreadsheetId || !clientEmail || !privateKey) {
      console.warn('Google Sheets credentials not fully configured. Skipping sheet append.');
      return;
    }

    const auth = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ['https://www.googleapis.com/auth/spreadsheets']
    });

    const sheets = google.sheets({ version: 'v4', auth });

    let numericScore = 1;
    if (classification.score === 'HOT') numericScore = 10;
    else if (classification.score === 'WARM') numericScore = 5;

    const row = [
      new Date().toISOString(),
      leadData.name,
      leadData.email,
      `Budget: ${leadData.budget} | Timeline: ${leadData.timeline} | Details: ${leadData.projectDetails}`,
      classification.score,
      numericScore,
      classification.reason
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Sheet1!A:H', // Adjust range if needed
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [row]
      }
    });

    console.log('Successfully appended row to Google Sheets.');
  } catch (error) {
    console.error('Error appending to Google Sheets:', error);
  }
};
