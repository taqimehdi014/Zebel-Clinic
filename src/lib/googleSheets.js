import { GOOGLE_APPS_SCRIPT_URL } from '../config'

export async function submitAppointmentToGoogleSheet(booking) {
  if (!GOOGLE_APPS_SCRIPT_URL) {
    console.info('Google Apps Script URL is not configured. Booking saved locally only.', booking)
    return { ok: false, localOnly: true }
  }

  const payload = {
    Timestamp: new Date().toISOString(),
    'Patient Name': booking.patientName || '',
    Phone: booking.phone || '',
    Email: booking.email || '',
    Service: booking.service || '',
    Doctor: booking.doctor || '',
    Date: booking.date || '',
    Time: booking.time || '',
    'Payment Method': booking.paymentMethod || 'Pending',
    Message: booking.notes || '',
    Status: booking.status || 'Pending',
  }

  try {
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error(`Google Sheets request failed: ${response.status}`)
    }

    return { ok: true, localOnly: false }
  } catch (error) {
    console.warn('Unable to send booking to Google Sheet. The booking remains saved locally.', error)
    return { ok: false, localOnly: true }
  }
}
