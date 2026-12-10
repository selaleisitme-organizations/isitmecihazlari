import API_BASE_URL from './config';

export function trackAppointmentReferral(referral) {
  if (!globalThis.crypto?.randomUUID) return;
  const visitId = crypto.randomUUID();
  let visitorId = crypto.randomUUID();
  try {
    const key = 'appointment-referral-visitor';
    visitorId = localStorage.getItem(key) || visitorId;
    localStorage.setItem(key, visitorId);
  } catch {
    // A visitor can use the booking form without browser storage.
  }
  fetch(`${API_BASE_URL}/api/appointments/referral-visit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ referral, visitId, visitorId }),
    keepalive: true,
  }).catch(() => {});
}
