'use client';
import { useState } from 'react';

export function ExpenseForm() {
  const [msg, setMsg] = useState('');
  async function submit(e: any) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch('/api/expenses', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    setMsg(r.ok ? 'Saved manual expense.' : 'Save failed / demo mode: check DATABASE_URL');
    if (r.ok) e.currentTarget.reset();
  }
  return (
    <form onSubmit={submit} className="grid md:grid-cols-3 gap-2.5">
      <input name="provider" placeholder="Provider e.g. ChatGPT" required />
      <input name="plan" placeholder="Plan" />
      <input name="amount" type="number" step="0.01" placeholder="Amount" required />
      <select name="currency"><option>USD</option><option>INR</option><option>AUD</option></select>
      <input name="usedPct" type="number" placeholder="Allowance used %" />
      <input name="renewal" type="date" />
      <input name="note" placeholder="Note" className="md:col-span-2" />
      <button type="submit" className="btn-primary justify-center">Save manual entry</button>
      {msg && <p className="muted text-[13px] md:col-span-3">{msg}</p>}
    </form>
  );
}

export function AckButton({ id }: { id: string }) {
  const [done, setDone] = useState(false);
  return (
    <button disabled={done} className="!py-1.5 !px-3"
      onClick={async () => {
        await fetch('/api/alerts/ack', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id }),
        });
        setDone(true);
      }}>
      {done ? 'Acknowledged' : 'Acknowledge'}
    </button>
  );
}
