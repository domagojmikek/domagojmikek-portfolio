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

        sneakerCollection: "Kolekcija tenisica",
        hikingAdventures: "Planinarske avanture",

        contactText: `Strastveno me zanimaju planinarenje, boravak u prirodi i otkrivanje novih staza.
        Također sam veliki ljubitelj tenisica, posebno adidas modela, kolekcionarstva rijetkih modela i sneaker kulture.
        Volim upoznavati ljude sličnih interesa, razmjenjivati iskustva i preporuke.
        Ako dijelimo neke od ovih strasti, slobodno mi se javite.
        Uvijek sam za dobro druženje i razmjenu mišljenja!`,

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

        sneakerCollection: "Sneaker Collection",
        hikingAdventures: "Hiking Adventures",

        contactText: `I'm passionate about hiking, exploring nature, and discovering new trails.
        I'm also a big sneaker enthusiast, particularly interested in adidas sneakers, collecting rare models, and sneaker culture.
        I enjoy connecting with like-minded people, sharing experiences, and exchanging recommendations.
        If we share any of these passions, feel free to reach out.
        Always happy to connect and exchange ideas!`,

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

    // Hero
    update(".hero-section .text h2", t.heroTitle);
    update(".hero-section .text p", t.heroText);

    updateLink('.hero-section a[href="#skills"]', t.skills);
    updateLink('.hero-section a[href="#interests"]', t.interests);
    updateLink('.hero-section a[href="#contact"]', t.contact);

    // Skills
    update(".skills-section h2", t.skills);
    update(".skills-section .text", t.skillsText);

    // Interests
    update(".interests-section h2", t.interests);

    update(
        '.interest-card[href="./shoes.html"] span',
        t.sneakerCollection
    );

    update(
        '.interest-card[href="./hiking.html"] span',
        t.hikingAdventures
    );

    // Contact
    update(".contact-section h2", t.contact);
    update(".contact-section .group .text", t.contactText);

    update('label[for="name"]', t.name);
    update('label[for="email"]', t.email);
    update('label[for="message"]', t.message);

    update(".contact-section button[type='submit']", t.send);

    // HTML language
    document.documentElement.lang = lang;

    // Remember selected language
    localStorage.setItem("portfolioLanguage", lang);

    // Active flag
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
