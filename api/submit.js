// // api/submit.js  — Vercel Serverless Function
// // Uses Resend (resend.com) to email you her response.
// // Set these two env vars in Vercel dashboard:
// //   RESEND_API_KEY  → your Resend API key
// //   TO_EMAIL        → your email address (where you want to receive responses)

// export default async function handler(req, res) {
//   // Only allow POST
//   if (req.method !== 'POST') {
//     return res.status(405).json({ error: 'Method not allowed' });
//   }

//   const { date, time, niceDate, niceTime, venue, activity, phone } = req.body;

//   // Basic validation
//   if (!date || !time || !venue || !activity || !phone) {
//     return res.status(400).json({ error: 'Missing required fields' });
//   }

//   const apiKey  = process.env.RESEND_API_KEY;
//   const toEmail = process.env.TO_EMAIL;

//   if (!apiKey || !toEmail) {
//     console.error('Missing env vars: RESEND_API_KEY or TO_EMAIL');
//     return res.status(500).json({ error: 'Server not configured' });
//   }

//   // Build a pretty HTML email
//   const emailHtml = `
//     <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 520px; margin: 0 auto; background: #fffaf9; border-radius: 20px; overflow: hidden; border: 2px solid #ffb3cc;">
      
//       <div style="background: linear-gradient(135deg, #ff6b9d, #c084fc); padding: 32px 28px; text-align: center;">
//         <div style="font-size: 3rem; margin-bottom: 8px;">💕🌸</div>
//         <h1 style="color: white; font-size: 1.6rem; margin: 0; font-weight: 800;">
//           She said YES, Jaanu! 🎉
//         </h1>
//         <p style="color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 0.95rem;">
//           Here are the details she filled in
//         </p>
//       </div>

//       <div style="padding: 28px 28px 24px;">
        
//         <table style="width: 100%; border-collapse: collapse;">
//           <tr>
//             <td style="padding: 14px 0; border-bottom: 1px solid #ffb3cc; vertical-align: top; width: 36px; font-size: 1.3rem;">📅</td>
//             <td style="padding: 14px 0 14px 12px; border-bottom: 1px solid #ffb3cc;">
//               <div style="font-size: 0.75rem; color: #7c5d7e; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700; margin-bottom: 3px;">Date &amp; Time</div>
//               <div style="font-size: 1rem; color: #2d1b2e; font-weight: 700;">${niceDate || date} at ${niceTime || time}</div>
//             </td>
//           </tr>
//           <tr>
//             <td style="padding: 14px 0; border-bottom: 1px solid #ffb3cc; vertical-align: top; font-size: 1.3rem;">📍</td>
//             <td style="padding: 14px 0 14px 12px; border-bottom: 1px solid #ffb3cc;">
//               <div style="font-size: 0.75rem; color: #7c5d7e; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700; margin-bottom: 3px;">Venue / Location</div>
//               <div style="font-size: 1rem; color: #2d1b2e; font-weight: 700;">${venue}</div>
//             </td>
//           </tr>
//           <tr>
//             <td style="padding: 14px 0; border-bottom: 1px solid #ffb3cc; vertical-align: top; font-size: 1.3rem;">🎉</td>
//             <td style="padding: 14px 0 14px 12px; border-bottom: 1px solid #ffb3cc;">
//               <div style="font-size: 0.75rem; color: #7c5d7e; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700; margin-bottom: 3px;">Activity</div>
//               <div style="font-size: 1rem; color: #2d1b2e; font-weight: 700;">${activity}</div>
//             </td>
//           </tr>
//           <tr>
//             <td style="padding: 14px 0; vertical-align: top; font-size: 1.3rem;">📱</td>
//             <td style="padding: 14px 0 14px 12px;">
//               <div style="font-size: 0.75rem; color: #7c5d7e; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700; margin-bottom: 3px;">Her Phone Number</div>
//               <div style="font-size: 1rem; color: #2d1b2e; font-weight: 700;">${phone}</div>
//             </td>
//           </tr>
//         </table>

//         <div style="margin-top: 24px; background: #fff0f5; border-radius: 14px; padding: 16px 18px; text-align: center; color: #7c5d7e; font-size: 0.88rem; line-height: 1.6;">
//           Submitted on ${new Date().toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' })}
//         </div>
//       </div>

//       <div style="padding: 0 28px 28px; text-align: center;">
//         <p style="font-size: 0.78rem; color: #c4b0c5; line-height: 1.6; margin: 0;">
//           You made a whole website for her. No big deal. 🙃<br/>
//           Go text her now!
//         </p>
//       </div>
//     </div>
//   `;

//   try {
//     const response = await fetch('https://api.resend.com/emails', {
//       method: 'POST',
//       headers: {
//         'Authorization': `Bearer ${apiKey}`,
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         from: 'Date Website <onboarding@resend.dev>', // free Resend sender — works without domain verification
//         to: [toEmail],
//         subject: '💕 She Said YES!! Here are the details 🌸',
//         html: emailHtml,
//       }),
//     });

//     if (!response.ok) {
//       const err = await response.json();
//       console.error('Resend error:', err);
//       return res.status(502).json({ error: 'Failed to send email', detail: err });
//     }

//     return res.status(200).json({ success: true });

//   } catch (err) {
//     console.error('Unexpected error:', err);
//     return res.status(500).json({ error: 'Internal server error' });
//   }
// }







export default async function handler(req, res) {
  console.log('Request received, method:', req.method);
  console.log('Request body:', req.body);

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { date, time, niceDate, niceTime, venue, activity, phone } = req.body || {};

  if (!date || !time || !venue || !activity || !phone) {
    console.log('Validation failed. Got:', { date, time, venue, activity, phone });
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const apiKey  = process.env.RESEND_API_KEY;
  const toEmail = process.env.TO_EMAIL;

  console.log('Has API key:', !!apiKey, '| TO_EMAIL:', toEmail);

  if (!apiKey || !toEmail) {
    console.error('Missing env vars: RESEND_API_KEY or TO_EMAIL');
    return res.status(500).json({ error: 'Server not configured' });
  }

  // ... emailHtml stays the same ...

  try {
    console.log('Calling Resend API...');
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Date Website <onboarding@resend.dev>',
        to: [toEmail],
        subject: '💕 She Said YES!! Here are the details 🌸',
        html: emailHtml,
      }),
    });

    console.log('Resend response status:', response.status);

    if (!response.ok) {
      const err = await response.json();
      console.error('Resend error:', JSON.stringify(err));
      return res.status(502).json({ error: 'Failed to send email', detail: err });
    }

    const result = await response.json();
    console.log('Email sent successfully:', result);
    return res.status(200).json({ success: true });

  } catch (err) {
    console.error('Unexpected error:', err.message);
    return res.status(500).json({ error: 'Internal server error' });
  }
}