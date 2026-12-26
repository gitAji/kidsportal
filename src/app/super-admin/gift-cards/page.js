"use client";
import { useCallback, useEffect, useState } from "react";
import { WpGifts } from '@/app/components/ui/glyphs';
import { auth } from "@/firebase/config";
import { formatMoney, giftOption } from "@/lib/giftCards";
import GiftSettingsForm from "./GiftSettingsForm";

const date = (ms) => (ms ? new Date(ms).toLocaleDateString("en-GB") : "—");
const STATUS = {
    active: ["Not claimed", "bg-amber-500/10 text-amber-400 border-amber-500/20"],
    claimed: ["Claimed", "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"],
    cancelled: ["Cancelled", "bg-rose-500/10 text-rose-400 border-rose-500/20"],
    expired: ["Expired", "bg-rose-500/10 text-rose-400 border-rose-500/20"],
};
// An unclaimed card past its date is still stored as active.
const statusOf = (card) => (card.status === "active" && card.expiresAt && card.expiresAt < Date.now() ? "expired" : card.status);

async function request(method, body) {
    const res = await fetch("/api/admin/gift-cards", {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${await auth.currentUser.getIdToken()}` },
        body: body && JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "The request failed.");
    return data;
}

export default function GiftCardsPage() {
    const [cards, setCards] = useState(null);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");

    const load = useCallback(() => request("GET")
        .then((data) => setCards(data.cards))
        .catch((err) => { setCards([]); setError(err.message); }), []);
    useEffect(() => { load(); }, [load]);

    const cancel = async (code) => {
        if (!window.confirm(`Cancel ${code}? It can no longer be claimed. Refund the payment in Stripe separately.`)) return;
        setError("");
        try { await request("POST", { code }); } catch (err) { setError(err.message); }
        load();
    };

    const changeExpiry = async (code, expiresAt) => {
        if (!window.confirm(`Change the last day to claim ${code} to ${expiresAt}? The buyer is not told automatically.`)) return;
        setError("");
        try { await request("POST", { code, expiresAt }); } catch (err) { setError(err.message); }
        load();
    };

    const q = search.trim().toLowerCase();
    const shown = (cards || []).filter((c) => !q || [c.code, c.buyerEmail, c.claimedByEmail, c.buyerName, c.recipientName].some((v) => v?.toLowerCase().includes(q)));

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-black text-adm-strong tracking-tight mb-2 flex items-center gap-4">
                    <WpGifts className="text-purple-500" /> Gift Cards
                </h1>
                <p className="text-adm-500 font-medium">
                    {cards ? `${cards.length} sold, ${cards.filter((c) => statusOf(c) === "active").length} not claimed yet` : "Loading..."}
                </p>
            </div>

            <GiftSettingsForm />

            <h2 className="text-2xl font-black text-adm-strong">Sold cards</h2>

            {error && <p role="alert" className="rounded-xl bg-rose-500/10 text-rose-400 px-4 py-3 font-bold">{error}</p>}

            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Code, name or email" aria-label="Search gift cards" className="w-full bg-adm-950 border border-adm-800 text-adm-strong font-bold px-5 py-4 rounded-2xl outline-none focus:border-blue-500" />

            <div className="bg-adm-950 border border-adm-800 rounded-3xl overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="text-[10px] font-black uppercase tracking-widest text-adm-500">
                            {["Code", "Gift", "Bought by", "Claimed by", "Status"].map((h) => <th key={h} className="px-5 py-4">{h}</th>)}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-adm-800/50">
                        {shown.map((c) => (
                            <tr key={c.code}>
                                <td className="px-5 py-4 font-mono font-bold text-adm-strong whitespace-nowrap">{c.code}</td>
                                <td className="px-5 py-4 text-adm-300 font-bold whitespace-nowrap">
                                    {giftOption(c.months)?.label}
                                    <span className="block text-xs text-adm-500">{formatMoney(c.amount, c.currency)} on {date(c.createdAt)}</span>
                                </td>
                                <td className="px-5 py-4 text-adm-300">
                                    {c.buyerEmail || "—"}
                                    {c.recipientName && <span className="block text-xs text-adm-500">For {c.recipientName}</span>}
                                </td>
                                <td className="px-5 py-4 text-adm-300">
                                    {c.claimedByEmail || "—"}
                                    {c.accessUntil && <span className="block text-xs text-adm-500">Premium until {date(c.accessUntil)}</span>}
                                </td>
                                <td className="px-5 py-4 whitespace-nowrap">
                                    <span className={`inline-block rounded-full border px-3 py-1 text-xs font-black ${STATUS[statusOf(c)]?.[1]}`}>{STATUS[statusOf(c)]?.[0] || c.status}</span>
                                    {c.status === "active" && (
                                        <label className="mt-1 block text-xs text-adm-500">
                                            Valid until{" "}
                                            <input type="date" key={c.expiresAt} defaultValue={c.expiresAt ? new Date(c.expiresAt).toISOString().slice(0, 10) : ""} min={new Date().toISOString().slice(0, 10)}
                                                onBlur={(e) => { const next = e.target.value; const now = c.expiresAt ? new Date(c.expiresAt).toISOString().slice(0, 10) : ""; if (next && next !== now) changeExpiry(c.code, next); }}
                                                className="min-h-11 rounded-lg border border-adm-800 bg-adm-900 px-2 font-bold text-adm-strong" />
                                        </label>
                                    )}
                                    {c.status === "active" && (
                                        <button type="button" onClick={() => cancel(c.code)} className="ml-3 min-h-11 text-xs font-bold text-rose-400 underline">Cancel code</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {!shown.length && (
                            <tr><td colSpan="5" className="px-5 py-14 text-center font-bold text-adm-500">{cards ? "No gift cards found." : "Loading..."}</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
