"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useChild } from './ChildProvider';
import en from '@/lib/learningZoneEn';
import { LESSON_LANGUAGES } from '@/lib/lessonLanguages';

const LanguageContext = createContext();

// ══════════════════════════════════════════════════════════════════
// Comprehensive translations for the learning zone
// ══════════════════════════════════════════════════════════════════
export const translations = {
    en,

    ta: {
        // Header
        stars_earned: "பெற்ற நட்சத்திரங்கள்",
        current_level: "தற்போதைய நிலை",
        achievements: "சாதனைகள்",
        settings: "அமைப்புகள்",
        logout: "வெளியேறு",
        next_level: "அடுத்த நிலை",
        explorer_rank: "ஆராய்ச்சியாளர் நிலை",
        see_you_soon: "மீண்டும் சந்திப்போம், ஆராய்ச்சியாளரே!",
        preparing_logout: "வெளியேறத் தயாராகிறது...",

        // Main page
        explorer: "ஆராய்ச்சியாளர்",
        welcome: "மீண்டும் வருக,",
        ready_adventure: "இன்றைய சாகசத்திற்கு தயாரா? புதிய நிலைகளை ஆராய கீழே ஒரு பாடத்தைத் தேர்ந்தெடுக்கவும்!",
        play_now: "இப்போது விளையாடு",
        adventure_on_hold: "சாகசம் நிறுத்தப்பட்டது!",
        trial_ended: "உங்கள் கற்றல் சோதனை முடிந்துவிட்டது. உங்கள் திட்டத்தைப் புதுப்பிக்க பெற்றோரிடம் கேளுங்கள்!",
        log_out: "வெளியேறு",

        // Subjects page
        select_level: "ஒரு நிலையைத் தேர்ந்தெடுக்கவும்",
        locked: "பூட்டப்பட்டது",
        ready_to_play: "விளையாடத் தயார்!",
        no_levels: "இந்த பாடத்திற்கு இன்னும் நிலைகள் இல்லை. பிறகு வாருங்கள்!",
        subject_not_found: "பாடம் கிடைக்கவில்லை.",
        back_to_dashboard: "டாஷ்போர்டுக்கு திரும்பு",
        your_subjects: "உங்கள் பாடங்கள்",
        no_subjects: "உங்கள் வகுப்பிற்கான பாடங்கள் இல்லை.",

        // Subject names
        subjects: {
            "English": "ஆங்கிலம்",
            "Math": "கணிதம்",
            "Tamil": "தமிழ்",
            "Science": "அறிவியல்",
            "Coding": "நிரலாக்கம்",
            "Computer Science": "கணினி அறிவியல்",
            "Life Skills": "வாழ்க்கைத் திறன்கள்",
            "Early Learning": "ஆரம்பக் கற்றல்"
        },

        // Footer
        crafted: "சிறந்ததாக உருவாக்கப்பட்டது",
        inspiring: "அடுத்த தலைமுறையை ஊக்கப்படுத்துகிறது",
        safety: "பாதுகாப்பு மற்றும் தனியுரிமை உத்தரவாதம்",

        // Language toggle
        switch_lang: "English",

        // Task Content Page
        listenToLesson: "பாடத்தைக் கவனிக்கவும்",
        lessonMastery: "பாடத் தேர்ச்சி",
        quizMastery: "வினாடி வினா தேர்ச்சி",
        examMastery: "தேர்வுத் தேர்ச்சி",
        proceedToNext: "அடுத்த நிலைக்குச் செல்க",
        backToLevels: "நிலைகளுக்குத் திரும்பு",
        yourAnswer: "உமது பதில்",
        correctText: "சரி!",
        wrongText: "தவறு!",
        tryAgain: "மீண்டும் முயற்சி செய்",
        checkAnswer: "பதிலைச் சரிபார்க்கவும்",
        selectOption: "விருப்பத்தைத் தேர்ந்தெடுக்கவும்",
        typeAnswer: "பதிலைத் தட்டச்சு செய்க",
        feedbackGood: "அருமை! 🌟 +10 புள்ளிகள்",
        selfCheckTitle: "நீங்களே சரிபாருங்கள்",
        modelAnswer: "சரியான விடை",
        selfCheckAsk: "உங்கள் விடையும் இதையே சொல்கிறதா?",
        selfCheckKeepGoing: "பரவாயில்லை. சரியான விடையை இன்னொரு முறை படியுங்கள்.",
        gotIt: "ஆம், சரி",
        notYet: "இன்னும் இல்லை",
        feedbackBad: "அய்யோ! மீண்டும் முயற்சி செய் 💪",
        lessonComplete: "பாடம் முடிந்தது!",
        pointsAdded: "புள்ளிகள் சேர்க்கப்பட்டன",
        myRewards: "எனது பரிசுகள்",
        backToMap: "வரைபடத்திற்குத் திரும்பு 🗺️",
        retakeExam: "தேர்வை மீண்டும் எழுது 🔁",
        practiceAgain: "மீண்டும் பயிற்சி செய் 🔁",
        attemptLabel: "முயற்சி",
        detailedRecap: "விரிவான மீள்பார்வை",
        question: "கேள்வி",
        skipped: "தவிர்க்கப்பட்டது",
        correctAnswer: "சரியான பதில்",
        timeTaken: "எடுத்த நேரம்",
        scoreLabel: "மதிப்பெண்",
        incorrectText: "தவறு!",
        time_left: "மீதமுள்ள நேரம்",
        one_min_left: "ஒரு நிமிடம் மீதமுள்ளது! உங்களால் முடியும்! ⏰",
        thirty_sec_left: "30 வினாடிகள் மீதமுள்ளன! இதோ முடிந்துவிடும்! 🚀",
        ten_sec_left: "விரைந்து செயல்படுங்கள்! 10 வினாடிகள் மட்டுமே உள்ளன! 🏁",
        thinking: "யோசிக்கிறேன்...",
        finish: "முடிந்தது! 🎉",
        next: "அடுத்து ➡️",
        skip: "தவிர் ⏭️",
        recentActivity: "சமீபத்திய செயல்பாடு",
        thinking_msg: "ம்ம், அதைச் சரிபார்க்கிறேன்...",
        hi: "வணக்கம்",
        explorer: "பயணி",
        imCharacter: "நான்",
        keep_practicing: "தொடர்ந்து பயிற்சி செய்யுங்கள்! 💪",
        perfect_medal: "அருமை! தங்கப் பதக்கம் 🏆",
        great_medal: "மிக நன்று! வெள்ளிப் பதக்கம் 🥈",
        good_medal: "நல்ல முயற்சி! வெண்கலப் பதக்கம் 🥉",
        owl_name: "பேராசிரியர் ஆந்தை",
        panda_name: "குட்டி பாண்டா",
        owl_default_msg: "கவனமாகப் படித்து உங்கள் சிறந்த முயற்சியைக் கொடுங்கள்!",
        in_a_row: "தொடர்ந்து {n} சரி!",
        panda_default_msg: "ஒன்றாகக் கற்றுக்கொள்வோம்!",
        writing_instruction: "தெளிவாக வரையவும், முடிந்ததும் 'நன்று!' என்பதைக் கிளிக் செய்யவும்",
        counting_instruction: "ஒவ்வொன்றையும் கிளிக் செய்ய முயற்சிக்கவும்!",
    },

    no: {
        // Header
        stars_earned: "Stjerner opptjent",
        current_level: "Nåværende nivå",
        achievements: "Prestasjoner",
        settings: "Innstillinger",
        logout: "Logg ut",
        next_level: "Neste nivå",
        explorer_rank: "Utforsker-rang",
        see_you_soon: "Vi sees snart, Utforsker!",
        preparing_logout: "Forbereder utlogging...",

        // Main page
        explorer: "Utforsker",
        welcome: "Velkommen tilbake,",
        ready_adventure: "Klar for dagens eventyr? Velg et fag nedenfor for å utforske nye nivåer og tjene stjerner!",
        play_now: "Spill nå",
        adventure_on_hold: "Eventyret er satt på pause!",
        trial_ended: "Prøveperioden din er over. Be foreldrene dine om å fornye planen din slik at du kan fortsette!",
        log_out: "LOGG UT",

        // Subjects page
        select_level: "Velg et nivå",
        locked: "Låst",
        ready_to_play: "Klar til å spille!",
        no_levels: "Ingen nivåer funnet for dette faget ennå. Kom tilbake senere!",
        subject_not_found: "Fag ikke funnet.",
        back_to_dashboard: "Tilbake til dashbord",
        your_subjects: "Dine fag",
        no_subjects: "Ingen fag funnet for din klasse.",

        // Subject names
        subjects: {
            "English": "Engelsk",
            "Math": "Matematikk",
            "Tamil": "Tamil",
            "Science": "Naturfag",
            "Coding": "Koding",
            "Computer Science": "Informatikk",
            "Life Skills": "Livsmestring",
            "Early Learning": "Tidlig læring"
        },

        // Footer
        crafted: "Laget for kvalitet",
        inspiring: "Inspirerer neste generasjon",
        safety: "Sikkerhet og personvern garantert",

        // Language toggle
        switch_lang: "English"
    },

    da: {
        // Header
        stars_earned: "Optjente stjerner",
        current_level: "Nuværende niveau",
        achievements: "Præstationer",
        settings: "Indstillinger",
        logout: "Log ud",
        next_level: "Næste niveau",
        explorer_rank: "Opdagerrang",
        see_you_soon: "Vi ses snart, opdager!",
        preparing_logout: "Logger ud...",

        // Main page
        explorer: "Opdager",
        welcome: "Velkommen tilbage,",
        ready_adventure: "Klar til dagens eventyr? Vælg et fag nedenfor for at udforske nye niveauer og samle stjerner!",
        play_now: "Spil nu",
        adventure_on_hold: "Eventyret er sat på pause!",
        trial_ended: "Din prøveperiode er slut. Bed dine forældre om at forny abonnementet, så du kan fortsætte!",
        log_out: "LOG UD",

        // Subjects page
        select_level: "Vælg et niveau",
        locked: "Låst",
        ready_to_play: "Klar til at spille!",
        no_levels: "Der er ingen niveauer i dette fag endnu. Kom tilbage senere!",
        subject_not_found: "Faget blev ikke fundet.",
        back_to_dashboard: "Tilbage til oversigten",
        your_subjects: "Dine fag",
        no_subjects: "Der er ingen fag til dit klassetrin.",

        // Subject names
        subjects: {
            "English": "Engelsk",
            "Math": "Matematik",
            "Tamil": "Tamil",
            "Science": "Natur og teknologi",
            "Coding": "Kodning",
            "Computer Science": "Datalogi",
            "Life Skills": "Livsfærdigheder",
            "Early Learning": "Tidlig læring"
        },

        // Footer
        crafted: "Lavet med omhu",
        inspiring: "Inspirerer den næste generation",
        safety: "Sikkerhed og privatliv i højsædet",

        // Language toggle
        switch_lang: "English"
    },
};

// ══════════════════════════════════════════════════════════════════
// Provider Component
// ══════════════════════════════════════════════════════════════════
export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState('en');
    const [languageLoaded, setLanguageLoaded] = useState(false);
    const { childUser } = useChild();

    // The parent's choice arrives with the child's profile: a child's own device
    // isn't allowed to read the parent's account directly.
    useEffect(() => {
        const code = LESSON_LANGUAGES[childUser?.learningLanguage]?.code || 'en';
        setLanguage(translations[code] ? code : 'en');
        setLanguageLoaded(true);
    }, [childUser]);

    const t = (key) => {
        const keys = key.split('.');
        let result = translations[language];
        for (const k of keys) {
            if (result && result[k] !== undefined) {
                result = result[k];
            } else {
                // Fallback to English
                let fallback = translations['en'];
                for (const fk of keys) {
                    if (fallback && fallback[fk] !== undefined) {
                        fallback = fallback[fk];
                    } else {
                        return key;
                    }
                }
                return fallback;
            }
        }
        return result;
    };

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'ta' : 'en');
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage, languageLoaded }}>
            {children}
        </LanguageContext.Provider>
    );
}

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
