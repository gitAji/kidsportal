"use client";
import { useCallback, useEffect, useRef, useState } from 'react';
import { PaperPlaneArt } from '@/app/components/ui/icons';
import { postJson } from '../../utils/apiClient';
import { useT, translate, dateLocale } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

const POLL_MS = 10000;
// The child's side of a conversation stays English, like the rest of their area.
const english = (text, values) => translate(text, values, 'en');

export default function MessageThread({ parentUid, childId, as, otherName }) {
  const siteTr = useT();
  const tr = as === 'child' ? english : siteTr;
  const [messages, setMessages] = useState(null);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef(null);

  const call = useCallback((body) => postJson('/api/messages', { parentUid, childId, as, ...body }, childId), [parentUid, childId, as]);

  const explain = useCallback((err) => setError(
    err.status === 401 && as === 'child' ? msg('Please log out and sign in again to use messages.') : err.message
  ), [as]);

  const load = useCallback(async () => {
    try {
      const data = await call({ action: 'list' });
      setMessages(data.messages);
      setError('');
    } catch (err) {
      explain(err);
    }
  }, [call, explain]);

  useEffect(() => {
    load();
    const timer = setInterval(load, POLL_MS);
    return () => clearInterval(timer);
  }, [load]);

  const count = messages?.length || 0;
  useEffect(() => { endRef.current?.scrollIntoView({ block: 'nearest' }); }, [count]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim() || sending) return;
    setSending(true);
    try {
      await call({ action: 'send', text });
      setText('');
      await load();
    } catch (err) {
      explain(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-6">
      <div className="h-80 overflow-y-auto flex flex-col gap-2 mb-4">
        {messages?.length === 0 && <p className="m-auto text-sm font-bold text-slate-400">{tr("No messages yet. Say hello to")}{' '}{otherName}!</p>}
        {messages?.map((m) => (
          <div key={m.id} className={`max-w-[80%] rounded-2xl px-4 py-2 ${m.from === as ? 'self-end bg-blue-600 text-white' : 'self-start bg-slate-100 text-slate-800'}`}>
            <p className="text-sm font-medium whitespace-pre-wrap break-words">{m.text}</p>
            {m.sentAt && <p className="text-[10px] opacity-70 mt-0.5">{new Date(m.sentAt).toLocaleString(dateLocale(as === 'child' ? 'en' : undefined), { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</p>}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      {error && <p className="text-sm font-bold text-rose-500 mb-2">{tr(error)}</p>}
      <form onSubmit={send} className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={500}
          aria-label={tr("Message")}
          placeholder={tr('Write to {name}...', { name: otherName })}
          className="flex-1 min-w-0 rounded-xl border-2 border-slate-200 px-4 py-3 text-sm font-medium text-slate-800 focus:border-blue-500 outline-none"
        />
        <button type="submit" disabled={sending || !text.trim()} aria-label={tr("Send")} className="px-5 rounded-xl bg-blue-600 text-white disabled:opacity-40">
          <PaperPlaneArt className="brightness-0 invert" />
        </button>
      </form>
    </div>
  );
}
