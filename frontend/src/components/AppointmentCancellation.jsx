import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import API_BASE_URL from '../config';

export default function AppointmentCancellation({ token }) {
  const { t } = useTranslation();
  const [state, setState] = useState('ready');
  const key = 'appointmentPage.cancellation.';
  const finished = state === 'done' || state === 'unavailable';

  async function confirm() {
    if (state === 'saving' || finished) return;
    setState('saving');
    try {
      const response = await fetch(`${API_BASE_URL}/api/appointments/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });
      setState(response.ok ? 'done' : response.status === 409 ? 'unavailable' : 'retry');
    } catch {
      setState('retry');
    }
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <section className="w-full max-w-md rounded-3xl bg-white shadow-xl p-7 sm:p-10" aria-labelledby="appointment-cancellation-title">
        <h1 id="appointment-cancellation-title" className="text-2xl font-bold text-gray-900 mb-3">{t(`${key}title`)}</h1>
        <p className="mb-6 text-gray-600" role="status">
          {t(`${key}${finished || state === 'retry' ? state : 'prompt'}`)}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          {!finished && (
            <button type="button" disabled={state === 'saving'} onClick={confirm}
              className="rounded-lg bg-red-700 px-4 py-2.5 font-semibold text-white hover:bg-red-800 disabled:opacity-60">
              {t(`${key}${state === 'saving' ? 'saving' : 'confirm'}`)}
            </button>
          )}
          <Link className="font-semibold text-blue-800 underline underline-offset-4" to="/randevu">{t(`${key}back`)}</Link>
        </div>
      </section>
    </main>
  );
}
