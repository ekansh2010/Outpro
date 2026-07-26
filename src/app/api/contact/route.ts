import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, company, email, service, message } = body;

    if (!name || !company || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Log to standard server console output (always runs for traceability)
    console.log('--- Outpro Contact Submission ---');
    console.log(`Name:    ${name}`);
    console.log(`Company: ${company}`);
    console.log(`Email:   ${email}`);
    console.log(`Service: ${service || 'General'}`);
    console.log(`Message: ${message}`);
    console.log('---------------------------------');

    const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL;
    const hubspotPortalId = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;
    const hubspotFormId = process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID;

    let syncResult = 'simulated';

    // 1. HubSpot Integration
    if (hubspotPortalId && hubspotFormId) {
      try {
        const response = await fetch(
          `https://api.hsforms.com/submissions/v3/integration/submit/${hubspotPortalId}/${hubspotFormId}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              fields: [
                { name: 'firstname', value: name },
                { name: 'email', value: email },
                { name: 'company', value: company },
                { name: 'message', value: message },
                { name: 'service_of_interest', value: service || 'General Inquiry' },
              ],
            }),
          }
        );
        if (response.ok) {
          syncResult = 'hubspot_success';
        } else {
          const errText = await response.text();
          console.error('HubSpot integration failed:', errText);
          syncResult = 'hubspot_failed';
        }
      } catch (err) {
        console.error('Error syncing to HubSpot:', err);
        syncResult = 'hubspot_error';
      }
    }

    // 2. Generic Webhook Integration (e.g. Slack, Discord, custom API)
    if (webhookUrl) {
      try {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            text: `*New Contact Form Submission on Outpro*\n\n*Name:* ${name}\n*Company:* ${company}\n*Email:* ${email}\n*Practice of Interest:* ${service || 'General'}\n*Message:* ${message}`,
          }),
        });
        if (response.ok) {
          syncResult = syncResult === 'simulated' ? 'webhook_success' : syncResult + '_and_webhook_success';
        } else {
          console.error('Webhook endpoint returned failure status:', response.status);
        }
      } catch (err) {
        console.error('Error triggering webhook:', err);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Contact form submission processed successfully.',
      sync: syncResult,
    });
  } catch (error) {
    console.error('Contact route handler caught error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
