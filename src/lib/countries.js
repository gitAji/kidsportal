// The countries offered at the bottom of the page, the currency each one is shown
// prices in, and the device time zones that point to it. A country without its
// own price list (India, Sri Lanka, Poland, Iceland) is shown US dollars.
export const COUNTRIES = [
    { code: 'GLOBAL', name: 'Global', currency: 'USD', zones: [] },
    { code: 'US', name: 'United States', currency: 'USD', zones: ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Phoenix', 'America/Anchorage', 'America/Detroit', 'America/Boise', 'Pacific/Honolulu'] },
    { code: 'GB', name: 'United Kingdom', currency: 'GBP', zones: ['Europe/London'] },
    { code: 'CA', name: 'Canada', currency: 'CAD', zones: ['America/Toronto', 'America/Vancouver', 'America/Edmonton', 'America/Winnipeg', 'America/Halifax', 'America/St_Johns', 'America/Regina', 'America/Montreal', 'America/Moncton', 'America/Whitehorse'] },
    { code: 'AU', name: 'Australia', currency: 'AUD', zones: ['Australia/Sydney', 'Australia/Melbourne', 'Australia/Brisbane', 'Australia/Perth', 'Australia/Adelaide', 'Australia/Hobart', 'Australia/Darwin', 'Australia/Canberra'] },
    { code: 'IN', name: 'India', currency: 'USD', zones: ['Asia/Kolkata', 'Asia/Calcutta'] },
    { code: 'LK', name: 'Sri Lanka', currency: 'USD', zones: ['Asia/Colombo'] },
    { code: 'AE', name: 'UAE', currency: 'AED', zones: ['Asia/Dubai'] },
    { code: 'NO', name: 'Norway', currency: 'NOK', zones: ['Europe/Oslo'] },
    { code: 'SE', name: 'Sweden', currency: 'SEK', zones: ['Europe/Stockholm'] },
    { code: 'DK', name: 'Denmark', currency: 'DKK', zones: ['Europe/Copenhagen'] },
    { code: 'FI', name: 'Finland', currency: 'EUR', zones: ['Europe/Helsinki'] },
    { code: 'IS', name: 'Iceland', currency: 'USD', zones: ['Atlantic/Reykjavik'] },
    { code: 'FR', name: 'France', currency: 'EUR', zones: ['Europe/Paris'] },
    { code: 'DE', name: 'Germany', currency: 'EUR', zones: ['Europe/Berlin', 'Europe/Busingen'] },
    { code: 'IT', name: 'Italy', currency: 'EUR', zones: ['Europe/Rome'] },
    { code: 'ES', name: 'Spain', currency: 'EUR', zones: ['Europe/Madrid', 'Atlantic/Canary'] },
    { code: 'NL', name: 'Netherlands', currency: 'EUR', zones: ['Europe/Amsterdam'] },
    { code: 'BE', name: 'Belgium', currency: 'EUR', zones: ['Europe/Brussels'] },
    { code: 'AT', name: 'Austria', currency: 'EUR', zones: ['Europe/Vienna'] },
    { code: 'PT', name: 'Portugal', currency: 'EUR', zones: ['Europe/Lisbon', 'Atlantic/Madeira', 'Atlantic/Azores'] },
    { code: 'GR', name: 'Greece', currency: 'EUR', zones: ['Europe/Athens'] },
    { code: 'IE', name: 'Ireland', currency: 'EUR', zones: ['Europe/Dublin'] },
    { code: 'CH', name: 'Switzerland', currency: 'CHF', zones: ['Europe/Zurich'] },
    { code: 'PL', name: 'Poland', currency: 'USD', zones: ['Europe/Warsaw'] },
];

export const countryByCode = (code) => COUNTRIES.find((c) => c.code === code) || COUNTRIES[0];
export const countryForZone = (zone) => COUNTRIES.find((c) => c.zones.includes(zone)) || COUNTRIES[0];
