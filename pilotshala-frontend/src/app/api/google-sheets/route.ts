import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Select the appropriate Google Sheet URL based on form type
    let googleSheetUrl: string | undefined;
    if (body.formType === 'contact-form') {
      googleSheetUrl = process.env.GOOGLE_SHEET_2;
    } else {
      googleSheetUrl = process.env.GOOGLE_SHEET_1;
    }

    if (!googleSheetUrl) {
      return NextResponse.json(
        { error: `Google Sheet URL not configured for ${body.formType || 'form'}` },
        { status: 500 }
      );
    }

    // Convert JSON data to URL-encoded form data format
    // Google Apps Script expects form-urlencoded data, not JSON
    const formData = new URLSearchParams();
    
    // Map form fields based on form type
    if (body.formType === 'demo-class-registration') {
      formData.append('Name', body.fullName || '');
      formData.append('Email', body.email || '');
      formData.append('Mobile', body.mobile || '');
      formData.append('Education', body.education || '');
      formData.append('FormType', 'Demo Class Registration');
      formData.append('Timestamp', body.timestamp || new Date().toISOString());
    } else if (body.formType === 'contact-form') {
      formData.append('Name', body.fullName || '');
      formData.append('Email', body.email || '');
      formData.append('Phone', body.phone || '');
      formData.append('Education', body.education || '');
      formData.append('CounsellingCourse', body.counsellingCourse || '');
      formData.append('Schedule', body.schedule || '');
      formData.append('Message', body.message || '');
      formData.append('AgreeToPrivacy', body.agreeToPrivacy ? 'Yes' : 'No');
      formData.append('Timestamp', body.timestamp || new Date().toISOString());
    } else {
      // Fallback: append all fields
      Object.keys(body).forEach((key) => {
        if (key !== 'formType' && body[key] !== null && body[key] !== undefined) {
          formData.append(key, String(body[key]));
        }
      });
    }

    const formDataString = formData.toString();
    console.log('Sending to Google Sheets:', {
      url: googleSheetUrl,
      formData: formDataString,
      formType: body.formType,
    });

    // Send data to Google Sheets as form-urlencoded (what Google Apps Script expects)
    const response = await fetch(googleSheetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formDataString,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Google Sheets API error:', errorText);
      throw new Error(`Google Sheets API error: ${response.statusText}`);
    }

    const result = await response.text();

    return NextResponse.json(
      { success: true, message: 'Form submitted successfully', data: result },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error('Error submitting to Google Sheets:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to submit form data';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

