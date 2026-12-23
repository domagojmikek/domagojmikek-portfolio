// HRVATSKI I ENGLESKI PRIJEVODI

const translations = {
    hr: {
        heroTitle: "Bok, ja sam Domagoj Mikek",
        heroText: `Magistar sam strojarstva s iskustvom rada kao tehnolog
        u tvrtki Končar Energetski transformatori. Usmjeren sam na
        optimizaciju proizvodnih procesa i razvoj tehnoloških rješenja.
        U slobodno vrijeme razvijam svoje programerske vještine,
        koje me posebno zanimaju, te istražujem primjenu digitalnih
        tehnologija u inženjerstvu. Volim sport, posebno nogomet,
        i strastveni sam planinar. Uvijek tražim nove izazove
        i prilike za profesionalni i osobni razvoj.`,

        skills: "Vještine",
        interests: "Interesi",
        contact: "Kontakt",

        skillsText: `Imam napredno znanje Microsoft Office alata
        te dobro poznajem AutoCAD i SolidWorks.
        Imam iskustva u radu sa SAP-om i Windchillom,
        koje koristim u svakodnevnom radu.
        Završio sam tečaj za Python developera na Algebri
        i dobro poznajem HTML i CSS.
        Nedavno sam počeo učiti JavaScript kako bih dodatno
        proširio svoje programerske vještine.`,

        programming: "Programiranje",
        hiking: "Planinarenje",
        shoes: "Tenisice",
        motor: "Motocikli",

        programmingText: `Posljednjih nekoliko godina učim programiranje
        i razvoj web-stranica, što je postalo jedan od mojih
        omiljenih hobija. Volim istraživati različite tehnologije,
        raditi na projektima i neprestano usavršavati svoje znanje.
        Otvoren sam za savjete i suradnju.`,

        hikingText: `Planinarim već godinama i zaista uživam
        u vremenu provedenom u prirodi. Istraživanje planinarskih
        staza, svladavanje novih terena i boravak na otvorenom
        pomažu mi da ostanem aktivan.`,

        shoesText: `Volim skupljati tenisice, ali svoju kolekciju
        održavam umjerenom i usmjerenom na kvalitetu.
        Cijenim jedinstven dizajn i raznolikost.
        Sa zanimanjem pratim kulturu tenisica.`,

        motorText: `Veliki sam ljubitelj motocikala i slobode
        koju pružaju. Donedavno sam vozio Suzuki SV650,
        koji sam često koristio za putovanja i planinarske izlete.
        Nadam se da ću u budućnosti ponovno imati motocikl
        i nastaviti istraživati nove ceste i mjesta.`,

        contactText: `Strastveno me zanimaju programiranje i razvoj
        web-stranica te uvijek želim učiti i usavršavati svoje
        vještine. Ako imate iskustva u programiranju i želite
        podijeliti znanje ili predstavljate tvrtku koja traži
        motiviranog developera, slobodno mi se javite!
        Otvoren sam za suradnju, mentorstvo i poslovne prilike
        u IT industriji. Povežimo se i napredujmo zajedno!`,

        name: "Ime i prezime",
        email: "E-mail",
        message: "Poruka",
        send: "Pošalji poruku"
    },

    en: {
        heroTitle: "Hi, I'm Domagoj Mikek",
        heroText: `A Master of Mechanical Engineering with experience
        as a technologist at Končar Power Transformers.
        Focused on optimizing manufacturing processes and
        technological solutions. In my free time, I am developing
        my programming skills, which I am particularly passionate
        about, and exploring the application of digital technologies
        in engineering. A sports enthusiast, especially in football,
        and an avid hiker. Always looking for new challenges
        and opportunities for professional and personal growth.`,

        skills: "Skills",
        interests: "Interests",
        contact: "Contact",

        skillsText: `I have advanced knowledge of Microsoft Office tools
        and am proficient in AutoCAD and SolidWorks.
        I have experience working with SAP and Windchill,
        which I use in my daily tasks.
        I have completed a Python developer course at Algebra
        and have a strong understanding of HTML and CSS.
        Additionally, I have recently started learning JavaScript
        to further expand my programming skills.`,

        programming: "Programming",
        hiking: "Hiking",
        shoes: "Shoes",
        motor: "Motorcycles",

        programmingText: `I have been learning programming and web
        development for the past few years, and it has become
        a passionate hobby of mine. I enjoy exploring different
        technologies, working on projects, and continuously
        improving my skills. I am open to advice and collaboration.`,

        hikingText: `I have been hiking for years and truly enjoy
        spending time in nature. Exploring trails, challenging
        myself with new terrains, and experiencing the outdoors
        help me stay active.`,

        shoesText: `I enjoy collecting sneakers, but I keep my
        collection balanced and focused on quality over quantity.
        I appreciate unique design and diversity.
        Sneaker culture is something I follow with interest.`,

        motorText: `I have a deep passion for motorcycles and the
        freedom they bring. Until recently, I owned a Suzuki SV650,
        which I often used for road trips and hiking adventures.
        I hope to own another motorcycle in the future and
        continue exploring new roads and places.`,

        contactText: `I am passionate about programming and web
        development and always eager to learn and improve my skills.
        If you are experienced in programming and willing to share
        knowledge, or if you represent a company looking for a
        motivated developer, feel free to reach out!
        I am open to collaboration, mentorship, and job
        opportunities in the tech industry.
        Let's connect and grow together!`,

        name: "Name",
        email: "Email",
        message: "Message",
        send: "Send message"
    }
};


// PROMJENA JEZIKA

function changeLanguage(lang) {

    const t = translations[lang];
    if (!t) return;

    const update = (selector, text) => {
        const element = document.querySelector(selector);
        if (element) element.textContent = text;
    };

    const updateLink = (selector, text) => {
        const element = document.querySelector(selector + " span");
        if (element) element.textContent = text;
    };

    update(".hero-section .text h2", t.heroTitle);
    update(".hero-section .text p", t.heroText);

    updateLink('.hero-section a[href="#skills"]', t.skills);
    updateLink('.hero-section a[href="#interests"]', t.interests);
    updateLink('.hero-section a[href="#contact"]', t.contact);

    update(".skills-section h2", t.skills);
    update(".skills-section .text", t.skillsText);

    update(".interests-section h2", t.interests);

    const interestLinks =
        document.querySelectorAll(".interests-section .links a");

    [t.programming, t.hiking, t.shoes, t.motor]
        .forEach((text, index) => {
            const span = interestLinks[index]?.querySelector("span");
            if (span) span.textContent = text;
        });

    const paragraphs =
        document.querySelectorAll(".interests-section .text p");

    [
        t.programmingText,
        t.hikingText,
        t.shoesText,
        t.motorText
    ].forEach((text, index) => {
        if (paragraphs[index]) {
            paragraphs[index].textContent = text;
        }
    });

    update(".contact-section h2", t.contact);
    update(".contact-section .group .text", t.contactText);

    update('label[for="name"]', t.name);
    update('label[for="email"]', t.email);
    update('label[for="message"]', t.message);

    update(".contact-section button[type='submit']", t.send);

    document.documentElement.lang = lang;

    localStorage.setItem("portfolioLanguage", lang);

    document.getElementById("lang-hr")
        ?.classList.toggle("active", lang === "hr");

    document.getElementById("lang-en")
        ?.classList.toggle("active", lang === "en");
}


// POVEZIVANJE ZASTAVICA

document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("lang-hr")
        ?.addEventListener("click", () => changeLanguage("hr"));

    document.getElementById("lang-en")
        ?.addEventListener("click", () => changeLanguage("en"));

    const savedLanguage =
        localStorage.getItem("portfolioLanguage") || "hr";

    changeLanguage(
        savedLanguage === "en" ? "en" : "hr"
    );

});
