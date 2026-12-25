import { msg } from '../app/i18n/msg';
// The countries offered at the bottom of the page, the currency each one is shown
// prices in, and the device time zones that point to it. A country without its
// own price list (India, Sri Lanka, Poland, Iceland) is shown US dollars.
export const COUNTRIES = [
    { code: 'GLOBAL', name: msg('Global'), currency: 'USD', zones: [] },
    { code: 'US', name: msg('United States'), currency: 'USD', zones: ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Phoenix', 'America/Anchorage', 'America/Detroit', 'America/Boise', 'Pacific/Honolulu'] },
    { code: 'GB', name: msg('United Kingdom'), currency: 'GBP', zones: ['Europe/London'] },
    { code: 'CA', name: msg('Canada'), currency: 'CAD', zones: ['America/Toronto', 'America/Vancouver', 'America/Edmonton', 'America/Winnipeg', 'America/Halifax', 'America/St_Johns', 'America/Regina', 'America/Montreal', 'America/Moncton', 'America/Whitehorse'] },
    { code: 'AU', name: msg('Australia'), currency: 'AUD', zones: ['Australia/Sydney', 'Australia/Melbourne', 'Australia/Brisbane', 'Australia/Perth', 'Australia/Adelaide', 'Australia/Hobart', 'Australia/Darwin', 'Australia/Canberra'] },
    { code: 'IN', name: msg('India'), currency: 'USD', zones: ['Asia/Kolkata', 'Asia/Calcutta'] },
    { code: 'LK', name: msg('Sri Lanka'), currency: 'USD', zones: ['Asia/Colombo'] },
    { code: 'AE', name: msg('UAE'), currency: 'AED', zones: ['Asia/Dubai'] },
    { code: 'NO', name: msg('Norway'), currency: 'NOK', zones: ['Europe/Oslo'] },
    { code: 'SE', name: msg('Sweden'), currency: 'SEK', zones: ['Europe/Stockholm'] },
    { code: 'DK', name: msg('Denmark'), currency: 'DKK', zones: ['Europe/Copenhagen'] },
    { code: 'FI', name: msg('Finland'), currency: 'EUR', zones: ['Europe/Helsinki'] },
    { code: 'IS', name: msg('Iceland'), currency: 'USD', zones: ['Atlantic/Reykjavik'] },
    { code: 'FR', name: msg('France'), currency: 'EUR', zones: ['Europe/Paris'] },
    { code: 'DE', name: msg('Germany'), currency: 'EUR', zones: ['Europe/Berlin', 'Europe/Busingen'] },
    { code: 'IT', name: msg('Italy'), currency: 'EUR', zones: ['Europe/Rome'] },
    { code: 'ES', name: msg('Spain'), currency: 'EUR', zones: ['Europe/Madrid', 'Atlantic/Canary'] },
    { code: 'NL', name: msg('Netherlands'), currency: 'EUR', zones: ['Europe/Amsterdam'] },
    { code: 'BE', name: msg('Belgium'), currency: 'EUR', zones: ['Europe/Brussels'] },
    { code: 'AT', name: msg('Austria'), currency: 'EUR', zones: ['Europe/Vienna'] },
    { code: 'PT', name: msg('Portugal'), currency: 'EUR', zones: ['Europe/Lisbon', 'Atlantic/Madeira', 'Atlantic/Azores'] },
    { code: 'GR', name: msg('Greece'), currency: 'EUR', zones: ['Europe/Athens'] },
    { code: 'IE', name: msg('Ireland'), currency: 'EUR', zones: ['Europe/Dublin'] },
    { code: 'CH', name: msg('Switzerland'), currency: 'CHF', zones: ['Europe/Zurich'] },
    { code: 'PL', name: msg('Poland'), currency: 'USD', zones: ['Europe/Warsaw'] },
];

export const countryByCode = (code) => COUNTRIES.find((c) => c.code === code) || COUNTRIES[0];
export const countryForZone = (zone) => COUNTRIES.find((c) => c.zones.includes(zone)) || COUNTRIES[0];
