import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import API_BASE_URL from '../config';
import { appointmentTimes } from '../appointmentTimes';

const CLINIC_ZONE = 'Europe/Istanbul';
const button = 'rounded-lg bg-blue-800 px-4 py-2.5 font-semibold text-white hover:bg-blue-900 disabled:opacity-60';
const secondary = 'rounded-lg border border-gray-300 px-4 py-2.5 font-semibold text-gray-800 hover:bg-gray-100 disabled:opacity-60';
const danger = 'rounded-lg bg-red-700 px-4 py-2.5 font-semibold text-white hover:bg-red-800 disabled:opacity-60';

async function manage(action, token, fields, signal) {
  const response = await fetch(`${API_BASE_URL}/api/appointments/manage/${action}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token, ...fields }),
    cache: 'no-store',
    signal,
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(response.status === 404 ? 'unavailable' : data?.code || 'retry');
  return data;
}

export default function AppointmentManagement() {
  const { hash } = useLocation();
  const token = new URLSearchParams(hash.slice(1)).get('anahtar') ?? '';
  return <ManagementScreen key={token} token={token} />;
}

function ManagementScreen({ token }) {
  const { t, i18n } = useTranslation();
  const [appointment, setAppointment] = useState(null);
  const [state, setState] = useState('loading');
  const [error, setError] = useState('');
  const [mode, setMode] = useState(null);
  const [saving, setSaving] = useState(false);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [note, setNote] = useState('');
  const [reload, setReload] = useState(0);
  const [availability, setAvailability] = useState(null);
  const [availabilityRetry, setAvailabilityRetry] = useState(0);
  const label = (key) => t(`appointmentPage.management.${key}`);

  useEffect(() => {
    if (state !== 'ready' || mode) return;
    function refreshVisible() {
      if (!document.hidden) setReload((value) => value + 1);
    }
    const timer = window.setInterval(refreshVisible, 30_000);
    document.addEventListener('visibilitychange', refreshVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshVisible);
    };
  }, [state, mode]);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const result = await manage('view', token, {}, controller.signal);
        if (controller.signal.aborted) return;
        setAppointment(result);
        setState('ready');
      } catch (failure) {
        if (!controller.signal.aborted) setState(failure.message === 'unavailable' ? 'unavailable' : 'retry');
      }
    }
    if (token) void load();
    return () => controller.abort();
  }, [token, reload]);

  useEffect(() => {
    if (mode !== 'change' || !date) return;
    const controller = new AbortController();
    manage('times', token, { date }, controller.signal)
      .then((times) => {
        if (!controller.signal.aborted) setAvailability({ date, times });
      })
      .catch((failure) => {
        if (controller.signal.aborted) return;
        if (failure.message === 'unavailable') {
          setMode(null);
          setState('unavailable');
        } else {
          setAvailability({ date, failed: true });
        }
      });
    return () => controller.abort();
  }, [mode, date, token, availabilityRetry]);

  function refreshTimes() {
    setAvailability(null);
    setAvailabilityRetry((value) => value + 1);
  }

  async function submit(event, action) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const result = await manage(action, token, action === 'change' ? { date, time, note } : {});
      if (action === 'cancel') {
        setAppointment(null);
        setState('cancelled');
      } else {
        setAppointment(result);
        setNote('');
      }
      setMode(null);
    } catch (failure) {
      if (failure.message === 'unavailable') {
        setAppointment(null);
        setState('unavailable');
      } else {
        setError(failure.message);
        if (failure.message === 'appointment_change_slot_taken') {
          setTime('');
          refreshTimes();
        }
      }
    } finally {
      setSaving(false);
    }
  }

  const format = (value) => new Intl.DateTimeFormat(i18n.resolvedLanguage, {
    dateStyle: 'long', timeStyle: 'short', timeZone: CLINIC_ZONE,
  }).format(new Date(value));
  const localDate = (value) => new Intl.DateTimeFormat('sv-SE', {
    year: 'numeric', month: '2-digit', day: '2-digit', timeZone: CLINIC_ZONE,
  }).format(new Date(value));
  const active = appointment && ['pending', 'confirmed'].includes(appointment.status);
  const rejected = state === 'ready' && appointment.status === 'rejected';
  const dayAvailability = availability?.date === date ? availability : null;

  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <section className="w-full max-w-lg rounded-3xl bg-white shadow-xl p-7 sm:p-10" aria-labelledby="appointment-management-title">
        <h1 id="appointment-management-title" className="mb-5 text-2xl font-bold text-gray-900">{label('title')}</h1>
        {state !== 'ready' ? (
          <>
            <p className="mb-4 text-gray-700" role="status">{label(token ? state : 'unavailable')}</p>
            {state === 'retry' && <button className={secondary} onClick={() => { setState('loading'); setReload((value) => value + 1); }}>{label('refresh')}</button>}
          </>
        ) : (
          <>
            <div className="mb-4 rounded-xl bg-blue-50 p-4 text-blue-950">
              <p className="text-sm" role="status">{label(`status_${appointment.status}`)}</p>
              <p className="mt-1 font-bold">{format(appointment.startsAt)}</p>
              {rejected && appointment.rejectionReason && <p className="mt-2 whitespace-pre-wrap break-words">{appointment.rejectionReason}</p>}
            </div>
            {appointment.change && (
              <div className="mb-5 rounded-xl border border-gray-200 p-4 text-sm" role="status">
                <p className="font-semibold">{label(`change_${appointment.change.status}`)}</p>
                <p>{format(appointment.change.startsAt)}</p>
                {appointment.change.rejectionReason && (
                  <p className="mt-2 whitespace-pre-wrap break-words">{appointment.change.rejectionReason}</p>
                )}
              </div>
            )}
            {active && !mode && (
              <div className="flex flex-wrap gap-3">
                {appointment.change?.status !== 'pending' && <button className={button} onClick={() => { setDate(localDate(appointment.startsAt)); setTime(''); setAvailability(null); setError(''); setMode('change'); }}>{label('edit')}</button>}
                <button className={secondary} onClick={() => { setError(''); setMode('cancel'); }}>{label('cancel')}</button>
              </div>
            )}
            {active && mode === 'change' && (
              <form className="space-y-4" onSubmit={(event) => submit(event, 'change')}>
                <p className="text-sm text-gray-700">{label('editHint')}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="grid gap-1 text-sm font-semibold">{label('date')}
                    <input className="min-w-0 rounded-lg border border-gray-300 p-2" type="date" min={localDate(Date.now())} required value={date} onChange={(event) => { setDate(event.target.value); setTime(''); setError(''); setAvailability(null); }} />
                  </label>
                  <label className="grid gap-1 text-sm font-semibold">{label('time')}
                    <select className="rounded-lg border border-gray-300 p-2" required disabled={!dayAvailability?.times?.length} value={time} onChange={(event) => setTime(event.target.value)}>
                      <option value="">{label(date && !dayAvailability ? 'loadingTimes' : 'selectTime')}</option>
                      {dayAvailability?.times && appointmentTimes.map((value) => (
                        <option key={value} value={value} disabled={!dayAvailability.times.includes(value)}>{value}</option>
                      ))}
                    </select>
                  </label>
                </div>
                {dayAvailability?.failed && (
                  <div className="text-sm text-red-800" role="status">
                    {label('timesUnavailable')}{' '}
                    <button type="button" className="font-semibold underline" onClick={refreshTimes}>{label('refresh')}</button>
                  </div>
                )}
                {dayAvailability?.times?.length === 0 && <p className="text-sm text-gray-700" role="status">{label('noTimes')}</p>}
                <label className="grid gap-1 text-sm font-semibold">{label('note')}
                  <textarea className="rounded-lg border border-gray-300 p-2" rows={2} maxLength={500} value={note} onChange={(event) => setNote(event.target.value)} />
                </label>
                <div className="flex flex-wrap gap-3">
                  <button className={button} disabled={saving || !dayAvailability?.times?.includes(time)}>{label('save')}</button>
                  <button className={secondary} type="button" disabled={saving} onClick={() => setMode(null)}>{label('back')}</button>
                </div>
              </form>
            )}
            {active && mode === 'cancel' && (
              <form onSubmit={(event) => submit(event, 'cancel')}>
                <p className="mb-3 text-gray-700">{label('cancelHint')}</p>
                <div className="flex flex-wrap gap-3">
                  <button className={danger} disabled={saving}>{label('confirmCancel')}</button>
                  <button className={secondary} type="button" disabled={saving} onClick={() => setMode(null)}>{label('back')}</button>
                </div>
              </form>
            )}
            {error && <p role="alert" className="mt-4 text-sm font-medium text-red-800">{label(error)}</p>}
          </>
        )}
        {state === 'cancelled' && (
          <Link className="mt-6 inline-block font-semibold text-blue-800 underline underline-offset-4" to="/randevu">{label('newRequest')}</Link>
        )}
        {rejected && (
          <div className="mt-5">
            <p className="mb-4 text-gray-700">{label('rebookHint')}</p>
            <Link className={`inline-block ${button}`} to="/randevu">{label('newRequest')}</Link>
          </div>
        )}
      </section>
    </main>
  );
}
