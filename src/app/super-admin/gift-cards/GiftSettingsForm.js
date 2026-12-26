"use client";
import { useEffect, useState } from "react";
import { auth } from "@/firebase/config";
import { CHILD_RANGE, formatMoney, GIFT_CURRENCIES, GIFT_OPTIONS, giftAmount, MAX_FEATURES, minPrice, VALID_YEARS_RANGE } from "@/lib/giftCards";

const INPUT = "mt-1.5 w-full bg-adm-900 border border-adm-800 text-adm-strong font-bold px-3 py-2.5 rounded-xl outline-none focus:border-blue-500";

async function request(method, body) {
    const res = await fetch("/api/admin/gift-settings", {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${await auth.currentUser.getIdToken()}` },
        body: body && JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "The request failed.");
    return data;
}

// The form holds text, so a half-typed number is not rewritten while typing.
const toForm = (settings) => ({
    validYears: String(settings.validYears),
    options: Object.fromEntries(GIFT_OPTIONS.map(({ months }) => {
        const option = settings.options[months];
        return [months, {
            maxChildren: String(option.maxChildren),
            features: option.features.join("\n"),
            prices: Object.fromEntries(Object.entries(option.prices).map(([currency, minor]) => [currency, String(minor / 100)])),
        }];
    })),
});

const fromForm = (form) => ({
    validYears: form.validYears,
    options: Object.fromEntries(Object.entries(form.options).map(([months, option]) => [months, {
        maxChildren: option.maxChildren,
        features: option.features.split("\n"),
        prices: Object.fromEntries(Object.entries(option.prices).filter(([, v]) => v !== "").map(([currency, v]) => [currency, Math.round(Number(v) * 100)])),
    }])),
});

export default function GiftSettingsForm() {
    const [form, setForm] = useState(null);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState({ text: "", bad: false });

    useEffect(() => {
        request("GET").then((data) => setForm(toForm(data.settings))).catch((err) => setMessage({ text: err.message, bad: true }));
    }, []);

    const setOption = (months, changes) => setForm((f) => ({ ...f, options: { ...f.options, [months]: { ...f.options[months], ...changes } } }));

    const save = async (event) => {
        event.preventDefault();
        setBusy(true);
        setMessage({ text: "", bad: false });
        try {
            const data = await request("PUT", { settings: fromForm(form) });
            setForm(toForm(data.settings));
            setMessage({ text: "Saved. New purchases use these terms.", bad: false });
        } catch (err) {
            setMessage({ text: err.message, bad: true });
        }
        setBusy(false);
    };

    const note = message.text && <p role={message.bad ? "alert" : "status"} className={`font-bold ${message.bad ? "text-rose-400" : "text-emerald-400"}`}>{message.text}</p>;
    if (!form) return note || <p className="font-bold text-adm-500">Loading settings...</p>;

    return (
        <form onSubmit={save} className="bg-adm-950 border border-adm-800 rounded-3xl p-5 sm:p-7 space-y-6">
            <div>
                <h2 className="text-2xl font-black text-adm-strong">What is for sale</h2>
                <p className="text-sm font-medium text-adm-500">Changes apply to cards bought from now on. Cards already sold keep their terms.</p>
            </div>

            <label className="block max-w-xs text-sm font-bold text-adm-300">
                Code valid for (years)
                <input type="number" required min={VALID_YEARS_RANGE[0]} max={VALID_YEARS_RANGE[1]} value={form.validYears} onChange={(e) => setForm({ ...form, validYears: e.target.value })} className={INPUT} />
            </label>
            {Number(form.validYears) < 5 && <p className="text-sm font-bold text-amber-400">US law requires gift cards to stay valid for at least 5 years.</p>}

            <div className="grid gap-5 lg:grid-cols-3">
                {GIFT_OPTIONS.map(({ months, label }) => {
                    const option = form.options[months];
                    return (
                        <fieldset key={months} className="min-w-0 space-y-4 rounded-2xl border border-adm-800 p-4">
                            <legend className="px-2 text-lg font-black text-adm-strong">{label}</legend>
                            <label className="block text-sm font-bold text-adm-300">
                                Children included
                                <input type="number" required min={CHILD_RANGE[0]} max={CHILD_RANGE[1]} value={option.maxChildren} onChange={(e) => setOption(months, { maxChildren: e.target.value })} className={INPUT} />
                            </label>
                            <label className="block text-sm font-bold text-adm-300">
                                Features shown to buyers (one per line, up to {MAX_FEATURES})
                                <textarea rows={5} value={option.features} onChange={(e) => setOption(months, { features: e.target.value })} className={INPUT} />
                            </label>
                            <div>
                                <p className="text-sm font-bold text-adm-300">Price (blank uses the automatic price)</p>
                                <div className="mt-1 grid grid-cols-2 gap-3">
                                    {GIFT_CURRENCIES.map((currency) => (
                                        <label key={currency} className="text-xs font-bold text-adm-500">
                                            {currency}
                                            <input type="number" step="0.01" min={minPrice(currency)} value={option.prices[currency] ?? ""} placeholder={formatMoney(giftAmount(months, currency), currency)} onChange={(e) => setOption(months, { prices: { ...option.prices, [currency]: e.target.value } })} className={INPUT} />
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </fieldset>
                    );
                })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
                <button type="submit" disabled={busy} className="min-h-11 rounded-xl bg-blue-600 px-6 font-black text-white disabled:opacity-60">{busy ? "Saving..." : "Save settings"}</button>
                {note}
            </div>
        </form>
    );
}
