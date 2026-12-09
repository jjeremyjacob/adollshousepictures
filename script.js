
/* ============================================================
   A DOLL'S HOUSE PICTURES
   PORTFOLIO / PROJECT DETAIL
============================================================ */

const projects = [

{
    title: "Stissing House / Craft Feast 2026",
    category: "2026 Craft Feast",
    type: "triple-vimeo",
    videos: [
        { vimeo: "1238353177", hash: "95dda1076c" },
        { vimeo: "1238355345", hash: "204b5872f8" },
        { vimeo: "1238354768", hash: "3c849b1a53" }
    ],
    format: "vertical",
    description: "",
    thumbnail: "images/optimized/thumbnails/stissinghouse_craftfeast.jpg",
    credits: [
        { role: "Direction, Photography, & Editing", names: ["Jeremy Jacob"] },
        { role: "Creative Direction", names: ["Katie Pierce", "Stissing House"] }
    ]
},

{
    title: "Nike",
    category: "Social Campaign",
    type: "vimeo",
    vimeo: "1226664744",
    thumbnail: "images/optimized/thumbnails/nike.jpg",
    format: "vertical",
    description: "",
    credits: [
            { role: "Creative Direction, Photography, Editing and Sound Design by", names: ["Jeremy Jacob"] },
    { role: "Choreographed and Performed by", names: ["Jack Ferver"] },
    ]
},

{
    title: "Storm King / Girl Group",
    category: "Performance Documentation",
    type: "vimeo",
    vimeo: "1007644295",
    thumbnail: "images/optimized/thumbnails/stormking_girlgroup.jpg",
    format: "wide",
    description: "Girl Group — Arlene Shechet x Annie-B Parson",
    credits: [
        { role: "Film Direction, Cinematography, and Editing", names: ["Jeremy Jacob"] },
        { role: "Artist", names: ["Arlene Shechet"] },
        { role: "Choreography", names: ["Annie-B Parson"] },
        { role: "Choreography in Collaboration with", names: ["Cecily Campbell", "Elizabeth DeMent", "Natalie Green", "Kashia Kancey", "Brooke Ashley Rucker", "Jin Ju Song-Begin"] },
        { role: "Costumes", names: ["Arlene Shechet"] },
        { role: "Sound Design", names: ["Tei Blow"] },
        { role: "Sound Supervision", names: ["Kwamina Binne"] },
        { role: "Stage Manager", names: ["Sara Procopio"] },
        { role: "Produced by", names: ["Storm King Art Center", "Big Dance Theater"] },
        { role: "Film Production", names: ["A Doll's House Pictures"] }
    ]
},

{
    title: "Trisha Brown Dance Company",
    category: "Photography",
    type: "carousel",
    images: [
        "images/TBDC_1.jpg",
        "images/TBDC_2.jpg",
        "images/TBDC_3.jpg",
        "images/TBDC_4.jpg",
        "images/TBDC_5.jpg",
        "images/TBDC_6.jpg",
        "images/TBDC_7.jpg"
    ],
    thumbnail: "images/optimized/thumbnails/trishabrown.jpg",
    description: "",
    credits: [
        { role: "Photography", names: ["Jeremy Jacob"] },
        { role: "For", names: ["Trisha Brown Dance Company"] }
    ]
},

{
    title: "Dance and Stuff",
    category: "Photography",
    type: "carousel",
    images: [
        "images/dns_1.jpg",
        "images/dns_2.jpg",
        "images/dns_3.jpg",
        "images/dns_4.jpg",
        "images/dns_5.jpg",
        "images/dns_6.jpg",
        "images/dns_7.jpg",
        "images/dns_8.jpg",
        "images/dns_9.jpg",
        "images/dns_10.jpg",
        "images/dns_11.jpg",
        "images/dns_12.jpg",
        "images/dns_13.jpg",
        "images/dns_14.jpg",
        "images/dns_15.jpg",
        "images/dns_16.jpg",
        "images/dns_17.jpg"
    ],
    thumbnail: "images/dns_1.jpg",
    description: "",
    credits: [
        { role: "Creative Direction", names: ["Jeremy Jacob"] }
    ]
},

{
    title: "Talbott & Arding",
    category: "Social Film",
    type: "vimeo",
    vimeo: "1226060926",
    thumbnail: "images/optimized/thumbnails/talbottandarding.jpg",
    format: "vertical",
    description: "A series of short-form films created for Talbott & Arding in Hudson, New York.",
    credits: [
        { role: "Creative Direction, Direction, Cinematography, and Editing", names: ["Jeremy Jacob"] },
        { role: "Production", names: ["A Doll's House Pictures"] },
        { role: "Client", names: ["Talbott & Arding"] }
    ]
},

{
    title: "MOPS",
    category: "Branding & Web Design",
    type: "carousel",
    images: [
        "images/optimized/MOPS1.jpg",
        "images/optimized/MOPS2.jpg",
        "images/optimized/MOPS3.jpg",
        "images/optimized/MOPS4.jpg",
        "images/optimized/MOPS5.jpg"
    ],
    thumbnail: "images/optimized/thumbnails/mops.jpg",
    description: "",
    credits: [
        { role: "Photography", names: ["Jeremy Jacob"] }
    ]
},

{
    title: "Stissing House / Oysters",
    category: "Social Campaign",
    type: "vimeo",
    vimeo: "1226955261",
    hash: "c019cba0b1",
    format: "vertical",
    thumbnail: "images/optimized/thumbnails/stissinghouse_oysters.jpg",
    description: "A series of short-form films created for Stissing House in Pine Plains, New York.",
    credits: [
        { role: "Direction, Photography, & Editing", names: ["Jeremy Jacob"] },
        { role: "Creative Direction", names: ["Katie Pierce", "Stissing House"] }
    ]
},

{
    title: "Cole Haan / Urban Jungle",
    category: "Social Campaign",
    type: "vimeo",
    vimeo: "1227036895",
    format: "vertical",
    thumbnail: "images/optimized/thumbnails/colehaan.jpg",
    description: "Cole Haan - Urban Jungle",
    credits: []
},

{
    title: "Stissing House / Sticky Toffee",
    category: "Social Campaign",
    type: "vimeo",
    vimeo: "1135735488",
    hash: "f8b1225c5d",
    thumbnail: "images/optimized/thumbnails/stissinghouse_toffee.jpg",
    format: "vertical",
    description: "A series of short-form stories created for Stissing House in Pine Plains, New York.",
    credits: [
        { role: "Direction, Photography, & Editing", names: ["Jeremy Jacob"] },
        { role: "Creative Direction", names: ["Katie Pierce", "Stissing House"] }
    ]
},

{
    title: "Munner Farm / Summer 2026",
    category: "Photography",
    type: "carousel",
    images: [
        "images/optimized/MF_1.jpg",
        "images/optimized/MF_2.jpg",
        "images/optimized/MF_3.jpg",
        "images/optimized/MF_4.jpg",
        "images/optimized/MF_5.jpg",
        "images/optimized/MF_6.jpg",
        "images/optimized/MF_7.jpg"
    ],
    description: "",
    credits: [
        { role: "Photography", names: ["Jeremy Jacob"] }
    ]
},

{
    title: "Storm King / Performance Highlights",
    category: "Performance Documentation",
    type: "vimeo",
    vimeo: "1122967020",
    format: "wide",
    thumbnail: "images/optimized/thumbnails/stormking_growth.jpg",
    description: "Growth: The Watch",
    credits: [
        { role: "Direction, Cinematography, Editing, and Post-Production", names: ["Jeremy Jacob"] },
        { role: "Artist", names: ["Kevin Beasley"] },
        { role: "Performance", names: ["Kevin Beasley"] },
        { role: "Presented by", names: ["Storm King Art Center"] }
    ]
},

{
    title: "Romber Works / Ross Brown",
    category: "Promotional Campaign",
    type: "vimeo",
    vimeo: "1119062430",
    format: "wide",
    description: "Profile on Cabinet Maker Ross Brown of Romber Works in Hudson, New York.",
    credits: [
        { role: "Creative Direction & Creator", names: ["Jeremy Jacob", "A Doll's House Pictures"] }
    ]
},

{
    title: "Bard College / It's Different",
    category: "Promotional Campaign",
    type: "vimeo",
    vimeo: "1229121057",
    hash: "3f29c53761",
    thumbnail: "images/optimized/thumbnails/bard.jpg",
    format: "wide",
    description: "",
    credits: [
        { role: "Creative Director, Director, & Producer", names: ["Jeremy Jacob"] },
        { role: "Written by", names: ["Savannah Lucas Sanchez"] },
        { role: "Photography, Editing, and Music by", names: ["Jeremy Jacob"] },
        { role: "Sound Recordist", names: ["Joao De La Cruz"] }
    ]
},

{
    title: "Lucinda Childs",
    category: "Promotional Campaign",
    type: "vimeo",
    vimeo: "1180594270",
    hash: "e61094d60c",
    format: "wide",
    description: "Fisher Center at Bard",
    credits: [
        { role: "Campaign Direction, Photography, Editing, and Titles by", names: ["Jeremy Jacob"] },
        { role: "Choreography", names: ["Lucinda Childs"] },
        { role: "Music", names: ["Philip Glass", "John Adams", "Johann Sebastian Bach"] },
        { role: "Featuring", names: ["Lucinda Childs Dance Company"] },
        { role: "Presented by", names: ["Fisher Center at Bard"] }
    ]
},

{
    title: "Suddenly Last Summer",
    category: "Promotional Campaign",
    type: "vimeo",
    vimeo: "1189497026",
    hash: "544bd60fa9",
    format: "wide",
    description: "Fisher Center at Bard",
    credits: [
        { role: "Campaign Direction, Photography, Editing and Titles by", names: ["Jeremy Jacob"] },
        { role: "Music", names: ["Courtney Bryan"] },
        { role: "Libretto", names: ["Gideon Lester", "Daniel Fish"] },
        { role: "Direction", names: ["Daniel Fish"] },
        { role: "Music Direction & Supervision", names: ["Nathan Koci"] },
        { role: "Scenic Design", names: ["Marsha Ginsberg"] },
        { role: "Costume Design", names: ["Terese Wadden"] },
        { role: "Lighting Design", names: ["Stacey Derosier"] },
        { role: "Projection Design", names: ["Joshua Thorson"] },
        { role: "Sound Design", names: ["Garth MacAleavey"] },
        { role: "Movement Direction", names: ["Beth Gill"] },
        { role: "Hair & Wig Design", names: ["Bobbie Zlotnik"] },
        { role: "Makeup Design", names: ["Anne Ford-Coates"] },
        { role: "Producer", names: ["Carter Edwards"] }
    ]
},

{
    title: "David",
    category: "Dance Film",
    type: "vimeo",
    vimeo: "638919399",
    format: "wide",
    description: "American Ballet Theatre",
    credits: [
        { role: "A Film by", names: ["Pam Tanowitz", "Jeremy Jacob"] },
        { role: "Directed, Edited, Color, Sound Design, and Title Design by", names: ["Jeremy Jacob"] },
        { role: "Choreography by", names: ["Pam Tanowitz"] },
        { role: "Starring", names: ["David Hallberg"] },
        { role: "Cinematography", names: ["Daniel Rampulla"] },
        { role: "Music", names: ["Lawrence Baldwin", "Luigi Boccherini"] },
        { role: "Costume Design", names: ["Reid Bartelme", "Harriet Jung"] },
        { role: "Produced by", names: ["Pam Tanowitz Dance", "A Doll's House Pictures"] },
        { role: "Commissioned by", names: ["American Ballet Theatre"] },
        { role: "Additional Support", names: ["Fisher Center at Bard"] }
    ]
},

{
    title: "I was waiting for the echo of a better day",
    category: "Dance Film Trailer",
    type: "vimeo",
    vimeo: "657102461",
    hash: "6c9471ddb3",
    format: "wide",
    description: "Fisher Center at Bard",
    credits: [
        { role: "Directed, Edited, Color, Sound Design, and Title Design by", names: ["Jeremy Jacob"] },
        { role: "Choreography by", names: ["Pam Tanowitz"] },
        { role: "Cinematography", names: ["Daniel Rampulla"] },
        { role: "Music", names: ["Jessie Montgomery", "Big Dog Little Dog"] },
        { role: "Featuring", names: ["Jason Collins", "Brittany Engel-Adams", "Christine Flores", "Zachary Gonder", "Lindsey Jones", "Victor Lozano", "Maile Okamura", "Melissa Toogood"] },
        { role: "Costume Design", names: ["Reid Bartelme", "Harriet Jung"] },
        { role: "Music Design and Mixing", names: ["Garth MacAleavey"] },
        { role: "Recording Engineering", names: ["Danny Blume"] },
        { role: "Music Arrangements", names: ["Eleanore Oppenheim"] },
        { role: "Produced by", names: ["Caleb Hammons", "Jeremy Jacob"] },
        { role: "Executive Producer", names: ["Gideon Lester"] },
        { role: "Production", names: ["Fisher Center at Bard", "A Doll's House Pictures"] }
    ]
},

{
    title: "J.Crew / Madewell",
    category: "Prop Styling",
    type: "carousel",
    images: [
        "images/optimized/MDWL_1.jpg",
        "images/optimized/MDWL_2.jpg",
        "images/MDWL_3.jpg",
        "images/optimized/MDWL_4.jpg",
        "images/optimized/MDWL_5.jpg",
        "images/optimized/MDWL_6.jpg",
        "images/optimized/MDWL_7.jpg",
        "images/MDWL_8.jpg",
        "images/MDWL_9.jpg",
        "images/optimized/MDWL_10.jpg",
        "images/optimized/MDWL_11.jpg",
        "images/optimized/MDWL_12.jpg",
        "images/MDWL_13.jpg",
        "images/MDWL_14.jpg",
        "images/optimized/MDWL_15.jpg",
        "images/optimized/MDWL_16.jpg",
        "images/MDWL_17.jpg",
        "images/optimized/MDWL_18.jpg",
        "images/optimized/MDWL_19.jpg",
        "images/optimized/MDWL_20.jpg",
        "images/optimized/MDWL_21.jpg",
        "images/optimized/MDWL_22.jpg",
        "images/optimized/MDWL_23.jpg",
        "images/optimized/MDWL_24.jpg",
        "images/MDWL_25.jpg",
        "images/optimized/MDWL_26.jpg",
        "images/MDWL_27.jpg",
        "images/optimized/MDWL_28.jpg",
        "images/MDWL_29.jpg",
        "images/optimized/MDWL_30.jpg",
        "images/optimized/MDWL_31.jpg",
        "images/optimized/MDWL_32.jpg",
        "images/optimized/MDWL_33.jpg",
        "images/optimized/MDWL_34.jpg"
    ],
    description: "",
                thumbnail: "images/optimized/thumbnails/MDWL_1.jpg",

    credits: [
        { role: "Prop Styling & Set Design", names: ["Jeremy Jacob"] }
    ]
},

{
    title: "Dear Merce",
    category: "Dance Film",
    type: "vimeo",
    vimeo: "1226947730",
    format: "wide",
    description: "",
    credits: [
        { role: "Direction, Music, Editing and Written by", names: ["Jeremy Jacob"] },
        { role: "Written by and Choreography by", names: ["Netta Yerushalmy"] },
        { role: "Director of Photography", names: ["Daniel Rampulla"] }
    ]
},

{
    title: "Good Night",
    category: "Short Film",
    type: "vimeo",
    vimeo: "1226948282",
        hash: "520804b73a",
    format: "wide",
    description: "Works & Process at the Guggenheim",
            thumbnail: "images/optimized/thumbnails/goodnight.jpg",

    credits: [
    { role: "A Film by", names: ["Jeremy Jacob"] },
    { role: "Created by", names: ["Jack Ferver", "Jeremy Jacob"] },
    { role: "Written, Choreographed, and Performed by", names: ["Jack Ferver"] },
    { role: "Commissioned by", names: ["Works & Process at the Guggenheim"] },
    { role: "Co-Presented by", names: ["New York Live Arts"] }
]
},

{
    title: "Gary Graham / Dressing",
    category: "Social Campaign",
    type: "vimeo",
    vimeo: "816869534",
    format: "vertical",
        thumbnail: "images/optimized/thumbnails/garygraham.jpg",

    description: "",
    credits: []
},

{
    title: "Stissing House / Fish Pie",
    category: "Social Campaign",
    type: "vimeo",
    vimeo: "1110256553",
    hash: "6b6b1e879b",
    format: "vertical",
            thumbnail: "images/optimized/thumbnails/stissinghouse_fishpie.jpg",

    description: "A series of short-form stories created for Stissing House in Pine Plains, New York.",
    credits: [
                { role: "Direction, Photography, & Editing", names: ["Jeremy Jacob"] },
        { role: "Creative Direction", names: ["Katie Pierce", "Stissing House"] }
    ]
},

{
    title: "Radioactive Practice",
    category: "Dance Film Trailer",
    type: "vimeo",
    vimeo: "1226957906",
    format: "wide",
    description: "Dance Film",
   credits: [
    { role: "Director", names: ["Jeremy Jacob"] },
    { role: "Director of Photography", names: ["Daniel Rampulla"] },
    { role: "Choreography", names: ["Abby Zbikowski"] },
    { role: "Dramaturgy", names: ["Momar Ndiaye"] },
    { role: "Performers", names: ["Alex Gossen", "Kashia Kancey", "Fiona Lundie", "Jennifer Meckley", "Benjamin Roach", "Jinsei Sato"] },
    { role: "Original Music", names: ["Raphael Xavier"] },
    { role: "Commissioned by", names: ["Dance Umbrella"] },
    { role: "Production", names: ["A Doll's House Pictures"] }
]
},

{
    title: "Romber Works / Hamlet on the Hudson",
    category: "Craftsmanship Portrait",
    type: "vimeo",
    vimeo: "1052327824",
    format: "wide",
        thumbnail: "images/optimized/thumbnails/romberworks_hamlet.jpg",
    description: "Custom Cabinetry project behind-the-scenes for Romber Works in Clermont, New York.",
    credits: [
        { role: "Creative Direction & Creator", names: ["Jeremy Jacob", "A Doll's House Pictures"] }
    ]
},

{
    title: "Cole Haan",
    category: "Social Campaign",
    type: "vimeo",
    vimeo: "1227036896",
    format: "vertical",
        thumbnail: "images/optimized/thumbnails/colehaan2.jpg",

    description: "Cole Haan - His & Hers",
    credits: []
},

{
    title: "Stissing House / Duck",
    category: "Social Campaign",
    type: "vimeo",
    vimeo: "1135779851",
    hash: "ce3e333307",
    format: "vertical",
        thumbnail: "images/optimized/thumbnails/stissinghouse_duck.jpg",

    description: "A series of short-form stories created for Stissing House in Pine Plains, New York.",
    credits: [
                { role: "Direction, Photography, & Editing", names: ["Jeremy Jacob"] },
        { role: "Creative Direction", names: ["Katie Pierce", "Stissing House"] }
    ]
},

{
    title: "Rodelinda",
    category: "Promotional Campaign",
    type: "vimeo",
    vimeo: "875550517",
    format: "wide",
        thumbnail: "images/optimized/thumbnails/rodelinda.jpg",
    description: "Hudson Hall",
    credits: [
    { role: "Direction & Production", names: ["R.B. Schlather"] },
    { role: "Cast", names: ["Keely Futterer", "Sun-Ly Pierce", "Karim Sulayman", "Teresa Buchholz", "Douglas Williams", "Brennan Hall"] },
    { role: "Associate Designer", names: ["Jiaying Zhang"] },
    { role: "Lighting Design", names: ["Masha Tsimring"] },
    { role: "Dramaturgy", names: ["Joseph Cermatori"] },
    { role: "Hair & Makeup", names: ["Matia Emsellem"] },
    { role: "Assistant Director", names: ["Emily Cuk"] },
    { role: "Musical Preparation", names: ["David Sytkowski"] },
    { role: "Presented by", names: ["Hudson Hall"] }
]
},

{
    title: "Stissing House / Cobbler",
    category: "Social Campaign",
    type: "vimeo",
    vimeo: "1119623841",
    format: "vertical",
    description: "A series of short-form stories created for Stissing House in Pine Plains, New York.",
    credits: [
                { role: "Direction, Photography, & Editing", names: ["Jeremy Jacob"] },
        { role: "Creative Direction", names: ["Katie Pierce", "Stissing House"] }
    ]
},

{
    title: "Not The Child",
    category: "Music Video",
    type: "vimeo",
    vimeo: "1226960266",
    format: "wide",
    description: "Chris Garneau",
    credits: [
        { role: "Directed, Edited, and Produced by", names: ["Jeremy Jacob"] },
        { role: "Choreography by", names: ["Jack Ferver"] },
        { role: "Director of Photography", names: ["Daniel Rampulla"] },
        { role: "Costumes by", names: ["Reid Bartelme"] }
    ]
},

{
    title: "The Little Lad: Anna",
    category: "Short Film",
    type: "vimeo",
    vimeo: "1227003478",
    format: "wide",
        thumbnail: "images/optimized/thumbnails/anna.jpg",
    description: "",
    credits: [
        { role: "Directed, Edited, Music, and Produced by", names: ["Jeremy Jacob"] },
        { role: "Written and Choreography by", names: ["Jack Ferver"] },
        { role: "Director of Photography", names: ["Daniel Rampulla"] }
    ]
},

{
    title: "Pastoral",
    category: "Promotional Campaign",
    type: "vimeo",
    vimeo: "1077279366",
    hash: "ad0af898cb",
    format: "wide",
        thumbnail: "images/optimized/thumbnails/pastoral.jpg",

    description: "Fisher Center at Bard",
    credits: [
    { role: "Campaign Direction, Photography, Editing, and Titles by", names: ["Jeremy Jacob"] },
    { role: "Choreography", names: ["Pam Tanowitz"] },
    { role: "Décor Design", names: ["Sarah Crowner"] },
    { role: "Music", names: ["Caroline Shaw"] },
    { role: "Costume Design", names: ["Reid Bartelme"] },
    { role: "Sound Design", names: ["Justin Ellington"] },
    { role: "Production & Lighting Design", names: ["Davison Scandrett"] },
    { role: "Associate Production Design", names: ["Nicholas Houfek"] },
    { role: "Associate Sound Design & Audio Supervisor", names: ["Stephen Jensen"] },
    { role: "Technical Director & Production Manager", names: ["Mark Quiles"] },
    { role: "Stage Manager", names: ["Nicole Mitchell Mommen"] },
    { role: "Rehearsal Director", names: ["Maile Okamura"] },
    { role: "Music Supervisor", names: ["Dana Jessen"] },
    { role: "Producer", names: ["Jason Collins"] },
    { role: "Presented by", names: ["Fisher Center at Bard"] }
]
},

{
    title: "Gary Graham / Corsage",
    category: "Social Campaign",
    type: "vimeo",
    vimeo: "816869497",
    format: "vertical",
    description: "",
    credits: []
},

{
    title: "Romber Works / Library",
    category: "Craftsmanship Portrait",
    type: "vimeo",
    vimeo: "1041157693",
    format: "wide",
    description: "Portrait of Custom Cabinetry project by Romber Works in Clermont, New York.",
    credits: [
        { role: "Creative Direction & Creator", names: ["Jeremy Jacob", "A Doll's House Pictures"] }
    ]
},

{
    title: "Cole Haan",
    category: "Social Campaign",
    type: "vimeo",
    vimeo: "1227036894",
    format: "vertical",
        thumbnail: "images/optimized/thumbnails/colehaan_dog.jpg",

    description: "Cole Haan - Puppy Love",
    credits: []
},

{
    title: "Illinoise",
    category: "Promotional Campaign",
    type: "vimeo",
    vimeo: "939996147",
    format: "wide",
    thumbnail: "images/optimized/thumbnails/illinoise.jpg",
    description: "Chicago Shakespeare Theater, Park Avenue Armory & Fisher Center at Bard",
    credits: [
        { role: "Campaign Direction, Photography, Editing and Titles by", names: ["Jeremy Jacob"] },
        { role: "Music & Lyrics", names: ["Sufjan Stevens"] },
        { role: "Story", names: ["Justin Peck", "Jackie Sibblies Drury"] },
        { role: "Direction & Choreography", names: ["Justin Peck"] },
        { role: "Music Direction & Supervision", names: ["Nathan Koci"] },
        { role: "Music Arrangements & Orchestrations", names: ["Timo Andres"] },
        { role: "Scenic Design", names: ["Adam Rigg"] },
        { role: "Lighting Design", names: ["Brandon Stirling Baker"] },
        { role: "Sound Design", names: ["Garth MacAleavey"] },
        { role: "Costume Design", names: ["Reid Bartelme", "Harriet Jung"] },
        { role: "Props Design", names: ["Andrew Diaz"] },
        { role: "Masks", names: ["Julian Crouch"] },
        { role: "Producers", names: ["Fisher Center at Bard", "Park Avenue Armory", "Chicago Shakespeare Theater"] }
    ]
},

{
    title: "Stissing House / Squash",
    category: "Social Campaign",
    type: "vimeo",
    vimeo: "1226973263",
    hash: "ab87885cfa",
    format: "vertical",
        thumbnail: "images/optimized/thumbnails/stissinghouse_squash.jpg",

    description: "A series of short-form stories created for Stissing House in Pine Plains, New York.",
    credits: [
                { role: "Direction, Photography, & Editing", names: ["Jeremy Jacob"] },
        { role: "Creative Direction", names: ["Katie Pierce", "Stissing House"] }
    ]
}

];


/* ============================================================
   SITE STATE + DOM
============================================================ */

const $ = (selector, root = document) => root?.querySelector(selector);
const $$ = (selector, root = document) => root ? [...root.querySelectorAll(selector)] : [];

const portfolioProjects = projects;

let currentProjectIndex = -1;
let activePlayer = null;
let activePlayers = [];
let activeProjectTransition = null;
let transitionVideoPlaying = false;
let projectTransitionToken = 0;
let carouselIndex = 0;
let carouselTouchX = 0;
let carouselTouchY = 0;
let drawerOpen = false;

const projectGrid = $("#projectGrid");
const projectElement = $("#project");
const detailView = $("#detailView");
const drawer = $("#projectsDrawer");
const drawerBackdrop = $("#drawerBackdrop");
const drawerList = $("#drawerArchiveList");


/* ============================================================
   UTILITIES
============================================================ */

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function pad(number) {
    return String(number).padStart(2, "0");
}

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "00:00";

    const n = Math.max(0, Math.floor(seconds));

    return `${pad(Math.floor(n / 60))}:${pad(n % 60)}`;
}

function getVimeoId(project) {
    if (project.vimeo) return project.vimeo;

    if (project.videos?.length) {
        return project.videos[0].vimeo;
    }

    return "";
}

function getThumbnail(project) {
    if (project.thumbnail) return project.thumbnail;

    const id = getVimeoId(project);

    if (id) {
        return `https://vumbnail.com/${encodeURIComponent(id)}.jpg`;
    }

    if (project.images?.length) {
        return project.images[0];
    }

    if (project.image) {
        return project.image;
    }

    return "";
}

function projectGroup(project) {
    const category = `${project.category || ""} ${project.title || ""}`.toLowerCase();

    if (/photograph|photo/.test(category)) return "Photography";
    if (/brand|design|web/.test(category)) return "Design";
    if (/dance|performance|choreograph/.test(category)) return "Performance";
    if (/campaign|social|promotional|commercial/.test(category)) return "Campaign";

    return "Film";
}


/* ============================================================
   PLAYER MANAGEMENT
============================================================ */

function closePlayers() {
    if (activePlayer) {
        try {
            activePlayer.destroy();
        } catch (_) {}

        activePlayer = null;
    }

    activePlayers.forEach(player => {
        try {
            player.destroy();
        } catch (_) {}
    });

    activePlayers = [];
}


/* ============================================================
   PROJECT DRAWER
============================================================ */

function closeDrawer() {
    if (!drawer || !drawerBackdrop) return;

    drawerOpen = false;

    drawer.classList.remove("is-open");
    drawerBackdrop.classList.remove("is-open");

    document.body.classList.remove("drawer-open");

    drawer.setAttribute("aria-hidden", "true");

    const menuButton = $("#menuButton");

    if (menuButton) {
        menuButton.setAttribute("aria-expanded", "false");
    }
}

function openDrawer() {
    if (!drawer || !drawerBackdrop) return;

    drawerOpen = true;

    drawer.classList.add("is-open");
    drawerBackdrop.classList.add("is-open");

    document.body.classList.add("drawer-open");

    drawer.setAttribute("aria-hidden", "false");

    const menuButton = $("#menuButton");

    if (menuButton) {
        menuButton.setAttribute("aria-expanded", "true");
    }
}

function updateDrawerActive() {
    $$(".drawer-project", drawerList).forEach(item => {
        item.classList.toggle(
            "is-active",
            Number(item.dataset.index) === currentProjectIndex
        );
    });
}

/* ============================================================
   DYNAMIC HERO
   Studio identity and editorial introduction.
============================================================ */

function buildHero() {
    const heroCategory = $("#heroCategory");
    const heroYear = $("#heroYear");

    if (heroCategory) {
        heroCategory.textContent = "AN INDEPENDENT CREATIVE STUDIO";
    }

    if (heroYear) {
        heroYear.textContent = new Date().getFullYear();
    }
}

/* ============================================================
   PORTFOLIO CARDS
============================================================ */

const PORTFOLIO_PAGE_SIZE = 8;

let cardPreviewTimer = null;
let pendingPreviewCard = null;
let activePreviewCard = null;
let activePreviewFrame = null;

let portfolioCardRecords = [];
let activePortfolioFilter = "all";
let visiblePortfolioCount = PORTFOLIO_PAGE_SIZE;
let scrollRevealObserver = null;

const viewMoreButton = $("#viewMoreWork");

function stopCardPreview(card = activePreviewCard) {
    if (!card) return;

    if (card === pendingPreviewCard) {
        window.clearTimeout(cardPreviewTimer);
        pendingPreviewCard = null;
    }

    if (card !== activePreviewCard) return;

    activePreviewFrame?.remove();
    card.classList.remove("is-previewing");
    activePreviewCard = null;
    activePreviewFrame = null;
}

function startCardPreview(card, project) {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const video = project.type === "vimeo"
        ? { vimeo: project.vimeo, hash: project.hash }
        : project.type === "triple-vimeo"
            ? project.videos?.[0]
            : null;

    if (!canHover || reduceMotion || !video?.vimeo || !window.Vimeo?.Player) return;

    window.clearTimeout(cardPreviewTimer);
    pendingPreviewCard = null;
    stopCardPreview();

    pendingPreviewCard = card;

    cardPreviewTimer = window.setTimeout(() => {
        pendingPreviewCard = null;

        if (!card.matches(":hover") && !card.matches(":focus")) return;

        const hash = video.hash
            ? `?h=${encodeURIComponent(video.hash)}&`
            : "?";

        const iframe = document.createElement("iframe");

        const isVertical =
            project.format === "vertical" ||
            project.type === "triple-vimeo";

        iframe.className = `card-video-preview${isVertical ? " is-vertical" : ""}`;

        iframe.src =
            `https://player.vimeo.com/video/${encodeURIComponent(video.vimeo)}${hash}` +
            "background=1&autoplay=0&loop=1&muted=1&autopause=1&controls=0&title=0&byline=0&portrait=0&playsinline=1&dnt=1";

        iframe.title = `${project.title} video preview`;
        iframe.setAttribute("aria-hidden", "true");
        iframe.tabIndex = -1;
        iframe.allow = "autoplay";

        const media = card.querySelector(".card-media");

        if (!media) return;

        media.append(iframe);
        card.classList.add("is-previewing");

        activePreviewCard = card;
        activePreviewFrame = iframe;

        const player = new Vimeo.Player(iframe);

        player.on("playing", () => {
            if (iframe.isConnected && activePreviewFrame === iframe) {
                iframe.classList.add("is-playing");
            }
        });

        player.ready()
            .then(() => player.disableTextTrack().catch(() => {}))
            .then(() => player.setMuted(true))
            .then(() => iframe.isConnected ? player.play() : undefined)
            .catch(() => {});

    }, 240);
}

function renderResponsiveImage(source, alt, options = {}) {
    const safeSource = escapeHTML(source);

    const relative = source
        .replace(/^images\/optimized\//, "")
        .replace(/^images\//, "");

    const mobileSource = `images/optimized/mobile/${relative}`;

    const responsiveSource = source.startsWith("images/")
        ? `<source media="(max-width: 700px)" srcset="${escapeHTML(mobileSource)}">`
        : "";

    const className = options.className
        ? ` class="${escapeHTML(options.className)}"`
        : "";

    const loading = options.loading || "lazy";

    const draggable = options.draggable === false
        ? ' draggable="false"'
        : "";

    return `
        <picture class="responsive-picture">
            ${responsiveSource}
            <img${className}
                 src="${safeSource}"
                 alt="${escapeHTML(alt)}"
                 loading="${escapeHTML(loading)}"
                 decoding="async"${draggable}>
        </picture>
    `;
}

function createCard(project, index, number) {
    const card = document.createElement("button");

    const thumb = getThumbnail(project);

    const isPortrait =
        project.format === "vertical" ||
        project.type === "triple-vimeo";

    const isSquare =
        project.type === "carousel" &&
        /MOPS/.test(project.title);

    card.type = "button";

    card.className =
        `project-card${isPortrait ? " is-portrait" : ""}${isSquare ? " is-square" : ""}`;

    card.dataset.index = index;
    card.dataset.group = projectGroup(project);

    card.setAttribute(
        "aria-label",
        `Open ${project.title}, ${project.category || "project"}`
    );

    card.innerHTML = `
        <div class="card-topline">
            <span class="card-number">
                ${pad(number)} / ${escapeHTML(projectGroup(project))}
            </span>

            <span class="card-category">
                ${escapeHTML(project.category || "")}
            </span>
        </div>

        <div class="card-media">
            ${
                thumb
                    ? renderResponsiveImage(thumb, project.title, {
                          className: "card-thumbnail",
                          loading: "lazy"
                      })
                    : ""
            }

            <span class="card-overlay"></span>
            <span class="card-play" aria-hidden="true">↗</span>
        </div>

        <div class="card-meta">
            <h3 class="card-title">${escapeHTML(project.title)}</h3>
        </div>
    `;

    card.addEventListener("click", () => {
        stopCardPreview(card);
        selectProject(index, card);
    });

    card.addEventListener("pointerenter", event => {
        if (event.pointerType === "mouse" || event.pointerType === "pen") {
            startCardPreview(card, project);
        }
    });

    card.addEventListener("pointerleave", () => stopCardPreview(card));
    card.addEventListener("focus", () => startCardPreview(card, project));
    card.addEventListener("blur", () => stopCardPreview(card));

    return card;
}


/* ============================================================
   PORTFOLIO PAGINATION
============================================================ */

function getFilteredPortfolioRecords() {
    return portfolioCardRecords.filter(record => {
        return activePortfolioFilter === "all" ||
            record.group === activePortfolioFilter;
    });
}

function renderPortfolioCards() {
    if (!projectGrid) return;

    const filteredRecords = getFilteredPortfolioRecords();

    const visibleRecords = filteredRecords.slice(
        0,
        visiblePortfolioCount
    );

    const fragment = document.createDocumentFragment();

    visibleRecords.forEach(record => {
        fragment.appendChild(record.card);
    });

    projectGrid.replaceChildren(fragment);

    if (viewMoreButton) {
        const hasMore = visibleRecords.length < filteredRecords.length;

        viewMoreButton.hidden = !hasMore;

        if (hasMore) {
            const remaining = filteredRecords.length - visibleRecords.length;

            viewMoreButton.innerHTML =
                `View more work <span aria-hidden="true">↓</span>` +
                `<span class="work-more-count">(${remaining} remaining)</span>`;
        }
    }

    const workTotal = $("#workTotal");

    if (workTotal) {
        if (filteredRecords.length === 0) {
            workTotal.textContent = "No projects";
        } else if (visibleRecords.length < filteredRecords.length) {
            workTotal.textContent =
                `Showing ${pad(visibleRecords.length)} of ${pad(filteredRecords.length)} projects`;
        } else {
            workTotal.textContent =
                activePortfolioFilter === "all"
                    ? `${pad(filteredRecords.length)} projects`
                    : `${pad(filteredRecords.length)} / ${pad(portfolioProjects.length)} projects`;
        }
    }

    if (scrollRevealObserver) {
        $$(".project-card", projectGrid).forEach(card => {
            card.classList.add("scroll-reveal");
            scrollRevealObserver.observe(card);
        });
    }
}

function showMorePortfolioCards() {
    const filteredRecords = getFilteredPortfolioRecords();

    if (visiblePortfolioCount >= filteredRecords.length) return;

    visiblePortfolioCount = Math.min(
        visiblePortfolioCount + PORTFOLIO_PAGE_SIZE,
        filteredRecords.length
    );

    renderPortfolioCards();
}


/* ============================================================
   BUILD PORTFOLIO + COMPLETE DRAWER ARCHIVE
============================================================ */

function buildPortfolio() {
    if (!projectGrid) {
        console.error("Portfolio could not initialize: #projectGrid was not found.");
        return;
    }

    projectGrid.innerHTML = "";
    portfolioCardRecords = [];

    if (drawerList) {
        drawerList.innerHTML = "";
    }

    portfolioProjects.forEach((project, number) => {
        const index = projects.indexOf(project);

        const card = createCard(project, index, number + 1);

        portfolioCardRecords.push({
            project,
            index,
            group: projectGroup(project),
            card
        });

        // The drawer always contains every project.
        if (drawerList) {
            const item = document.createElement("button");

            item.type = "button";
            item.className = "drawer-project";
            item.dataset.index = index;

            item.innerHTML = `
                <span class="drawer-project-number">${pad(number + 1)}</span>
                <span>${escapeHTML(project.title)}</span>
            `;

            item.addEventListener("click", () => {
                closeDrawer();
                selectProject(index);
            });

            drawerList.appendChild(item);
        }
    });

    const count = `${pad(portfolioProjects.length)} projects`;

    const navCount = $("#navCount");
    const drawerProjectCount = $("#drawerProjectCount");

    if (navCount) navCount.textContent = pad(portfolioProjects.length);

    if (drawerProjectCount) {
        drawerProjectCount.textContent = pad(portfolioProjects.length);
    }

    const groupCounts = {
        Film: 0,
        Campaign: 0,
        Photography: 0,
        Design: 0,
        Performance: 0
    };

    portfolioProjects.forEach(project => {
        groupCounts[projectGroup(project)] += 1;
    });

    const allCount = $("#count-all");

    if (allCount) {
        allCount.textContent = pad(portfolioProjects.length);
    }

    Object.entries(groupCounts).forEach(([group, total]) => {
        const countElement = $(`#count-${group}`);

        if (countElement) {
            countElement.textContent = pad(total);
        }
    });

    activePortfolioFilter = "all";
    visiblePortfolioCount = PORTFOLIO_PAGE_SIZE;

    renderPortfolioCards();

    if (viewMoreButton) {
        viewMoreButton.addEventListener("click", showMorePortfolioCards);
    }
}


/* ============================================================
   SCROLL REVEALS
============================================================ */

function initializeScrollReveals() {
    if (
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const elements = $$([
        ".intro-band",
        ".featuredproject",
        ".section-heading",
        ".category-browser",
        ".project-card",
        ".studio-note"
    ].join(","));

    elements.forEach((element, index) => {
        element.classList.add("scroll-reveal");

        if (element.matches(".project-card")) {
            element.style.setProperty(
                "--reveal-delay",
                `${(index % 4) * 45}ms`
            );
        }
    });

    scrollRevealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add("is-visible");
            scrollRevealObserver.unobserve(entry.target);
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -4% 0px"
    });

    elements.forEach(element => {
        scrollRevealObserver.observe(element);
    });
}


/* ============================================================
   CATEGORY FILTERS
============================================================ */

function applyFilter(filter) {
    activePortfolioFilter = filter;
    visiblePortfolioCount = PORTFOLIO_PAGE_SIZE;

    // Filtering applies to the complete archive, not only
    // the cards currently visible on the page.
    renderPortfolioCards();

    $$(".filter-option", $("#categoryBrowser")).forEach(button => {
        const active = button.dataset.filter === filter;

        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
    });
}


/* ============================================================
   CATEGORY FILTERS
============================================================ */

function applyFilter(filter) {
    const cards = $$(".project-card", projectGrid);

    let visibleCount = 0;

    cards.forEach(card => {
        const visible =
            filter === "all" ||
            card.dataset.group === filter;

        card.hidden = !visible;

        if (!visible) stopCardPreview(card);

        if (visible) {
            visibleCount += 1;
        }
    });

    $$(".filter-option", $("#categoryBrowser")).forEach(button => {
        const active = button.dataset.filter === filter;

        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    const workTotal = $("#workTotal");

    if (workTotal) {
        workTotal.textContent = filter === "all"
            ? `${pad(visibleCount)} projects`
            : `${pad(visibleCount)} / ${pad(cards.length)} projects`;
    }
}


/* ============================================================
   PROJECT INFORMATION
============================================================ */

function renderCredits(project) {
    if (!project.credits?.length) return "";

    return `
        <div class="project-credits">
            ${project.credits.map(credit => {
                const role = credit.role || "";

                const names = (credit.names || [])
                    .map(escapeHTML)
                    .join(" / ");

                return `
                    <span class="project-credit">
                        <span class="credit-role">${escapeHTML(role)}</span>
                        <span>${names}</span>
                    </span>
                `;
            }).join("")}
        </div>
    `;
}

function renderProjectInfo(project) {
    return `
        <div class="project-info">
            <h1 class="project-title">${escapeHTML(project.title)}</h1>

            <div class="project-category">
                ${escapeHTML(project.category || "")}
            </div>

            ${
                project.description
                    ? `<div class="project-description">${escapeHTML(project.description).replace(/\n/g, "<br>")}</div>`
                    : ""
            }

            ${renderCredits(project)}
        </div>
    `;
}


/* ============================================================
   VIMEO PLAYER
============================================================ */

function renderVimeoMarkup(project) {
    const hash = project.hash
        ? `?h=${encodeURIComponent(project.hash)}&`
        : "?";

    const id = encodeURIComponent(project.vimeo);

    return `
        <div class="vimeo-wrap ${project.format === "vertical" ? "vertical" : ""}">
            <div class="vimeo-frame">

                <iframe
                    class="project-vimeo"
                    src="https://player.vimeo.com/video/${id}${hash}transparent=0&controls=0&title=0&byline=0&portrait=0&dnt=1&playsinline=1"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowfullscreen
                    loading="eager"
                    title="${escapeHTML(project.title)}">
                </iframe>

                <button
                    class="vimeo-click-overlay"
                    type="button"
                    aria-label="Play or pause video">
                </button>

                <div class="vimeo-controls">
                    <button class="vimeo-control vimeo-play" type="button">Play</button>

                    <span class="vimeo-time">00:00 / 00:00</span>

                    <div class="vimeo-progress-wrap">
                        <input
                            class="vimeo-progress"
                            type="range"
                            min="0"
                            max="100"
                            value="0"
                            step=".1"
                            aria-label="Video progress">
                    </div>

                    <button class="vimeo-control vimeo-sound" type="button">Sound off</button>
                    <button class="vimeo-control vimeo-fullscreen" type="button">Full</button>
                </div>

            </div>
        </div>
    `;
}

let vimeoApiPromise = null;

function loadVimeoAPI() {
    if (window.Vimeo && window.Vimeo.Player) {
        return Promise.resolve(true);
    }

    if (vimeoApiPromise) {
        return vimeoApiPromise;
    }

    vimeoApiPromise = new Promise(resolve => {
        const existing = document.querySelector('script[data-vimeo-api]');

        const script = existing || document.createElement("script");

        let settled = false;

        const finish = value => {
            if (settled) return;

            settled = true;
            resolve(value);
        };

        script.addEventListener(
            "load",
            () => finish(!!(window.Vimeo && window.Vimeo.Player)),
            { once: true }
        );

        script.addEventListener(
            "error",
            () => finish(false),
            { once: true }
        );

        if (!existing) {
            script.src = "https://player.vimeo.com/api/player.js";
            script.async = true;
            script.dataset.vimeoApi = "true";

            document.head.appendChild(script);
        }

        window.setTimeout(() => {
            finish(!!(window.Vimeo && window.Vimeo.Player));
        }, 8000);
    });

    return vimeoApiPromise;
}


/* ============================================================
   SINGLE VIMEO INITIALIZATION
============================================================ */

async function initializeSingleVimeo() {
    const iframe = $(".project-vimeo", projectElement);

    if (!iframe) return;

    const wrapper = iframe.closest(".vimeo-wrap");
    const transitionToken = projectTransitionToken;

    const apiAvailable = await loadVimeoAPI();

    if (
        !apiAvailable ||
        !window.Vimeo ||
        !window.Vimeo.Player ||
        !iframe.isConnected
    ) {
        iframe.src = iframe.src.replace("controls=0", "controls=1");

        const controls = $(".vimeo-controls", wrapper);

        if (controls) controls.hidden = true;

        clearProjectTransitionPoster(transitionToken);

        return;
    }

    const player = new Vimeo.Player(iframe);

    activePlayer = player;
    player.on("playing", () => clearProjectTransitionPoster(transitionToken));

    const play = $(".vimeo-play", wrapper);
    const overlay = $(".vimeo-click-overlay", wrapper);
    const sound = $(".vimeo-sound", wrapper);
    const full = $(".vimeo-fullscreen", wrapper);
    const progress = $(".vimeo-progress", wrapper);
    const time = $(".vimeo-time", wrapper);

    try {
        await player.ready();
        await player.disableTextTrack().catch(() => {});
    } catch (_) {
        if (player === activePlayer) {
            activePlayer = null;
        }

        return;
    }

    if (player !== activePlayer || !iframe.isConnected) return;

    const showControls = () => {
        wrapper.classList.add("controls-visible");

        clearTimeout(wrapper._hideControls);

        wrapper._hideControls = setTimeout(() => {
            wrapper.classList.remove("controls-visible");
        }, 2300);
    };

    const togglePlay = async () => {
        try {
            if (await player.getPaused()) {
                await player.play();
            } else {
                await player.pause();
            }

            showControls();
        } catch (error) {
            console.warn("Vimeo playback could not start.", error);
        }
    };

    play?.addEventListener("click", togglePlay);
    overlay?.addEventListener("click", togglePlay);

    wrapper.addEventListener("mousemove", showControls);
    wrapper.addEventListener("touchstart", showControls, { passive: true });

    player.on("play", () => {
        if (play) play.textContent = "Pause";
    });

    player.on("pause", () => {
        if (play) play.textContent = "Play";
    });

    player.on("timeupdate", data => {
        if (progress) {
            progress.value = data.duration
                ? data.seconds / data.duration * 100
                : 0;
        }

        if (time) {
            time.textContent =
                `${formatTime(data.seconds)} / ${formatTime(data.duration)}`;
        }
    });

    player.on("loaded", data => {
        if (time) {
            time.textContent = `00:00 / ${formatTime(data.duration)}`;
        }
    });

    sound?.addEventListener("click", async () => {
        try {
            const volume = await player.getVolume();

            await player.setVolume(volume > 0 ? 0 : 1);

            sound.textContent = volume > 0 ? "Sound off" : "Sound on";

            showControls();
        } catch (_) {}
    });

    progress?.addEventListener("input", async () => {
        try {
            const duration = await player.getDuration();

            await player.setCurrentTime(
                duration * Number(progress.value) / 100
            );
        } catch (_) {}
    });

    full?.addEventListener("click", async () => {
        try {
            await player.requestFullscreen();
        } catch (_) {}
    });

    try {
        await player.setVolume(0);
    } catch (_) {}
}


/* ============================================================
   TRIPLE VIMEO PROJECT
============================================================ */

function renderTriple(project) {
    const videos = (project.videos || []).slice(0, 3);

    return `
        <div class="project-media">
            <div class="triple-vertical-grid">

                ${videos.map((video, index) => {
                    const hash = video.hash
                        ? `?h=${encodeURIComponent(video.hash)}&`
                        : "?";

                    return `
                        <div class="vimeo-wrap vertical triple-vimeo-wrap">
                            <div class="vimeo-frame">

                                <iframe
                                    class="triple-project-vimeo"
                                    src="https://player.vimeo.com/video/${encodeURIComponent(video.vimeo)}${hash}transparent=0&controls=0&title=0&byline=0&portrait=0&dnt=1&playsinline=1"
                                    allow="autoplay; fullscreen; picture-in-picture"
                                    allowfullscreen
                                    loading="lazy"
                                    title="${escapeHTML(project.title)} — video ${index + 1}">
                                </iframe>

                                <button
                                    class="vimeo-click-overlay"
                                    type="button"
                                    aria-label="Play or pause video">
                                </button>

                                <div class="vimeo-controls">
                                    <button class="vimeo-control vimeo-play" type="button">Play</button>

                                    <span class="vimeo-time">00:00 / 00:00</span>

                                    <div class="vimeo-progress-wrap">
                                        <input
                                            class="vimeo-progress"
                                            type="range"
                                            min="0"
                                            max="100"
                                            value="0"
                                            step=".1"
                                            aria-label="Video progress">
                                    </div>

                                    <button class="vimeo-control vimeo-sound" type="button">Sound off</button>
                                    <button class="vimeo-control vimeo-fullscreen" type="button">Full</button>
                                </div>

                            </div>
                        </div>
                    `;
                }).join("")}

            </div>
        </div>
    `;
}

async function initializeTripleVimeo() {
    const iframes = $$(".triple-project-vimeo", projectElement);
    const transitionToken = projectTransitionToken;

    if (!iframes.length) return;

    const apiAvailable = await loadVimeoAPI();

    if (!apiAvailable || !window.Vimeo || !window.Vimeo.Player) {
        iframes.forEach(iframe => {
            if (iframe.isConnected) {
                iframe.src = iframe.src.replace("controls=0", "controls=1");
            }

            const controls = $(".vimeo-controls", iframe.closest(".triple-vimeo-wrap"));

            if (controls) controls.hidden = true;
        });

        clearProjectTransitionPoster(transitionToken);

        return;
    }

    for (const iframe of iframes) {
        if (!iframe.isConnected) continue;

        const wrapper = iframe.closest(".triple-vimeo-wrap");

        const player = new Vimeo.Player(iframe);

        activePlayers.push(player);
        player.on("playing", () => clearProjectTransitionPoster(transitionToken));

        const play = $(".vimeo-play", wrapper);
        const overlay = $(".vimeo-click-overlay", wrapper);
        const sound = $(".vimeo-sound", wrapper);
        const full = $(".vimeo-fullscreen", wrapper);
        const progress = $(".vimeo-progress", wrapper);
        const time = $(".vimeo-time", wrapper);

        const showControls = () => {
            wrapper.classList.add("controls-visible");

            clearTimeout(wrapper._hideControls);

            wrapper._hideControls = setTimeout(() => {
                wrapper.classList.remove("controls-visible");
            }, 2300);
        };

        const togglePlay = async () => {
            try {
                if (await player.getPaused()) {
                    await player.play();
                } else {
                    await player.pause();
                }

                showControls();
            } catch (error) {
                console.warn("Vimeo playback could not start.", error);
            }
        };

        try {
            await player.ready();
            await player.disableTextTrack().catch(() => {});
        } catch (_) {
            continue;
        }

        if (!iframe.isConnected) {
            try {
                player.destroy();
            } catch (_) {}

            continue;
        }

        play?.addEventListener("click", togglePlay);
        overlay?.addEventListener("click", togglePlay);

        wrapper.addEventListener("mousemove", showControls);
        wrapper.addEventListener("touchstart", showControls, { passive: true });

        player.on("play", () => {
            if (play) play.textContent = "Pause";
        });

        player.on("pause", () => {
            if (play) play.textContent = "Play";
        });

        player.on("timeupdate", data => {
            if (progress) {
                progress.value = data.duration
                    ? data.seconds / data.duration * 100
                    : 0;
            }

            if (time) {
                time.textContent =
                    `${formatTime(data.seconds)} / ${formatTime(data.duration)}`;
            }
        });

        player.on("loaded", data => {
            if (time) {
                time.textContent = `00:00 / ${formatTime(data.duration)}`;
            }
        });

        sound?.addEventListener("click", async () => {
            try {
                const volume = await player.getVolume();

                await player.setVolume(volume > 0 ? 0 : 1);

                sound.textContent = volume > 0 ? "Sound off" : "Sound on";

                showControls();
            } catch (_) {}
        });

        progress?.addEventListener("input", async () => {
            try {
                const duration = await player.getDuration();

                await player.setCurrentTime(
                    duration * Number(progress.value) / 100
                );
            } catch (_) {}
        });

        full?.addEventListener("click", async () => {
            try {
                await player.requestFullscreen();
            } catch (_) {}
        });

        try {
            await player.setVolume(0);
        } catch (_) {}
    }
}


/* ============================================================
   IMAGE CAROUSEL
============================================================ */

function renderCarousel(project) {
    const images = project.images || [];

    carouselIndex = 0;

    return `
        <div class="project-media">
            <div class="image-carousel">

                <div class="carousel-stage">

                    <button
    class="carousel-arrow carousel-prev"
    type="button"
    aria-label="Previous image">
    <span aria-hidden="true"></span>
</button>

                    <div class="carousel-image-wrap">
                        ${images.map((image, index) => renderResponsiveImage(
                            image,
                            `${project.title} — ${index + 1} of ${images.length}`,
                            {
                                className: `carousel-image${index === 0 ? " active" : ""}`,
                                loading: index < 2 ? "eager" : "lazy",
                                draggable: false
                            }
                        )).join("")}
                    </div>

                   <button
    class="carousel-arrow carousel-next"
    type="button"
    aria-label="Next image">
    <span aria-hidden="true"></span>
</button>

                </div>

                <div class="carousel-meta">
                    <span class="carousel-current">01</span> / ${pad(images.length)}
                </div>

            </div>
        </div>
    `;
}

function setCarousel(index) {
    const carousel = $(".image-carousel", projectElement);

    if (!carousel) return;

    const images = $$(".carousel-image", carousel);

    if (!images.length) return;

    carouselIndex = (index + images.length) % images.length;

    images.forEach((image, i) => {
        image.classList.toggle("active", i === carouselIndex);
    });

    const current = $(".carousel-current", carousel);

    if (current) {
        current.textContent = pad(carouselIndex + 1);
    }
}

function initializeCarousel() {
    const carousel = $(".image-carousel", projectElement);

    if (!carousel) return;

    $(".carousel-prev", carousel)?.addEventListener("click", () => {
        setCarousel(carouselIndex - 1);
    });

    $(".carousel-next", carousel)?.addEventListener("click", () => {
        setCarousel(carouselIndex + 1);
    });

    const wrap = $(".carousel-image-wrap", carousel);

    if (!wrap) return;

    wrap.addEventListener("touchstart", event => {
        carouselTouchX = event.touches[0].clientX;
        carouselTouchY = event.touches[0].clientY;
    }, { passive: true });

    wrap.addEventListener("touchend", event => {
        const dx = event.changedTouches[0].clientX - carouselTouchX;
        const dy = event.changedTouches[0].clientY - carouselTouchY;

        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            setCarousel(carouselIndex + (dx < 0 ? 1 : -1));
        }
    }, { passive: true });
}


/* ============================================================
   PROJECT RENDERING
============================================================ */

async function renderProject(project) {
    closePlayers();

    if (!projectElement) return;

    projectElement.innerHTML = "";

    if (project.type === "page") {
        try {
            const response = await fetch(project.page);

            if (!response.ok) {
                throw new Error("Page unavailable");
            }

            const parsed = new DOMParser().parseFromString(
                await response.text(),
                "text/html"
            );

            projectElement.innerHTML = parsed.body?.innerHTML || "";

        } catch (_) {
            projectElement.innerHTML = `
                <div class="project-error">
                    <h1>${escapeHTML(project.title)}</h1>
                    <p>This project could not be loaded.</p>
                </div>
            `;
        }

        return;
    }

    if (project.type === "vimeo") {
        projectElement.innerHTML =
            renderVimeoMarkup(project) +
            renderProjectInfo(project);

        initializeSingleVimeo();

    } else if (project.type === "triple-vimeo") {
        projectElement.innerHTML =
            renderTriple(project) +
            renderProjectInfo(project);

        initializeTripleVimeo();

    } else if (project.type === "carousel") {
        projectElement.innerHTML =
            renderCarousel(project) +
            renderProjectInfo(project);

        initializeCarousel();

    } else if (project.type === "image") {
        projectElement.innerHTML = `
            <div class="project-media image-project">
                ${renderResponsiveImage(project.image, project.title, {
                    className: "project-image",
                    loading: "eager"
                })}
            </div>
            ${renderProjectInfo(project)}
        `;

    } else if (project.type === "text") {
        projectElement.innerHTML = `
            <div class="project-text">
                ${escapeHTML(project.title)}
                <div class="text-project-description">
                    ${escapeHTML(project.description || "")}
                </div>
            </div>
        `;
    }
}

function clearProjectTransitionPoster(token = projectTransitionToken) {
    if (token !== projectTransitionToken) return;

    transitionVideoPlaying = true;

    const poster = activeProjectTransition;
    if (!poster?.classList.contains("project-transition-poster")) return;
    if (poster.classList.contains("is-dismissing")) return;

    poster.classList.add("is-dismissing");
    const fade = poster.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: 180, easing: "ease-out", fill: "forwards" }
    );

    fade.onfinish = () => {
        if (token !== projectTransitionToken || activeProjectTransition !== poster) return;
        poster.remove();
        activeProjectTransition = null;
    };
}

function clearProjectTransition() {
    projectTransitionToken += 1;
    activeProjectTransition?.remove();
    activeProjectTransition = null;
    transitionVideoPlaying = false;
}

function animateProjectCardIntoDetail(card, project) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const source = $(".card-media img", card);
    const sourceUrl = source?.currentSrc || source?.src;
    if (!sourceUrl) return;

    const start = source.getBoundingClientRect();
    if (!start.width || !start.height) return;

    const flight = document.createElement("div");
    flight.className = "project-opening-flight";
    flight.setAttribute("aria-hidden", "true");
    flight.style.top = `${start.top}px`;
    flight.style.left = `${start.left}px`;
    flight.style.width = `${start.width}px`;
    flight.style.height = `${start.height}px`;

    const image = document.createElement("img");
    image.src = sourceUrl;
    image.alt = "";
    image.draggable = false;
    flight.append(image);
    document.body.append(flight);
    activeProjectTransition = flight;

    requestAnimationFrame(() => {
        if (activeProjectTransition !== flight) return;

        const target = $(
            ".triple-vimeo-wrap, .vimeo-wrap, .carousel-image.active, .project-image, .project-media",
            projectElement
        );
        const end = target?.getBoundingClientRect();

        if (!target || !end?.width || !end.height) {
            flight.remove();
            activeProjectTransition = null;
            return;
        }

        const isVideo = target.matches(".vimeo-wrap, .triple-vimeo-wrap");
        const frames = [
            {
                top: `${start.top}px`,
                left: `${start.left}px`,
                width: `${start.width}px`,
                height: `${start.height}px`,
                opacity: 1,
                offset: 0
            },
            {
                top: `${end.top}px`,
                left: `${end.left}px`,
                width: `${end.width}px`,
                height: `${end.height}px`,
                opacity: 1,
                offset: isVideo ? 1 : .84
            }
        ];

        if (!isVideo) frames.push({ opacity: 0, offset: 1 });

        const animation = flight.animate(frames, {
            duration: isVideo ? 560 : 660,
            easing: "cubic-bezier(.22,.61,.36,1)",
            fill: "forwards"
        });

        animation.onfinish = () => {
            if (activeProjectTransition !== flight) {
                flight.remove();
                return;
            }

            if (!isVideo) {
                flight.remove();
                activeProjectTransition = null;
                return;
            }

            flight.className = "project-transition-poster";
            flight.removeAttribute("style");
            target.append(flight);

            if (transitionVideoPlaying) clearProjectTransitionPoster();
        };
    });
}


/* ============================================================
   OPEN / CLOSE PROJECT DETAIL
============================================================ */

function selectProject(index, sourceCard = null) {
    if (index < 0 || index >= projects.length) return;
    if (!detailView || !projectElement) return;

    currentProjectIndex = index;
    clearProjectTransition();

    const project = projects[index];

    detailView.classList.add("is-open");
    detailView.setAttribute("aria-hidden", "false");

    document.body.classList.add("detail-open");

    const displayIndex = index + 1;

    const detailCount = $("#detailCount");
    const previousButton = $("#previousProject");
    const nextButton = $("#nextProject");

    if (detailCount) {
        detailCount.textContent =
            `${pad(displayIndex)} / ${pad(portfolioProjects.length)}`;
    }

    if (previousButton) previousButton.disabled = false;
    if (nextButton) nextButton.disabled = false;

    updateDrawerActive();

    renderProject(project);

    if (sourceCard) animateProjectCardIntoDetail(sourceCard, project);

    detailView.scrollTop = 0;

    try {
        history.replaceState(
            null,
            "",
            `#project-${index + 1}`
        );
    } catch (_) {}
}

function closeDetail() {
    closePlayers();
    clearProjectTransition();

    if (!detailView) return;

    detailView.classList.remove("is-open");
    detailView.setAttribute("aria-hidden", "true");

    document.body.classList.remove("detail-open");

    currentProjectIndex = -1;

    try {
        history.replaceState(
            null,
            "",
            location.pathname + location.search
        );
    } catch (_) {}
}

function goProject(direction) {
    if (!projects.length) return;

    const next =
        (currentProjectIndex + direction + projects.length) % projects.length;

    selectProject(next);
}


/* ============================================================
   STORIES DROPDOWN
============================================================ */

document.addEventListener("click", event => {
    const dropdown = $("#storiesDropdown");
    const button = $("#storiesDropdownButton");

    if (!dropdown || !button) return;

    if (button.contains(event.target)) {
        const open = dropdown.classList.toggle("is-open");

        button.setAttribute("aria-expanded", String(open));

    } else if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("is-open");

        button.setAttribute("aria-expanded", "false");
    }
});

document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;

    const dropdown = $("#storiesDropdown");
    const button = $("#storiesDropdownButton");

    if (dropdown && button) {
        dropdown.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
        button.blur();
    }
});


/* ============================================================
   SITE EVENTS
   Delegated navigation events also work if navigation.js
   inserts the shared navigation after this file loads.
============================================================ */

document.addEventListener("click", event => {
    const target = event.target;

    const menuButton = target.closest("#menuButton");
    const drawerClose = target.closest("#drawerClose");
    const backdrop = target.closest("#drawerBackdrop");
    const backButton = target.closest("#backButton");
    const previousButton = target.closest("#previousProject");
    const nextButton = target.closest("#nextProject");
    const drawerWorkLink = target.closest("#drawerWorkLink");
    const workNav = target.closest("#workNav");

    if (menuButton) {
        event.preventDefault();

        if (drawerOpen) {
            closeDrawer();
        } else {
            openDrawer();
        }

        return;
    }

    if (drawerClose || backdrop) {
        closeDrawer();
        return;
    }

    if (backButton) {
        closeDetail();
        return;
    }

    if (previousButton) {
        goProject(-1);
        return;
    }

    if (nextButton) {
        goProject(1);
        return;
    }

    if (drawerWorkLink) {
        closeDrawer();
        return;
    }

    if (workNav) {
        closeDetail();
    }
});


/* ============================================================
   CATEGORY FILTER EVENTS
============================================================ */

$$(".filter-option", $("#categoryBrowser")).forEach(button => {
    button.addEventListener("click", () => {
        applyFilter(button.dataset.filter);
    });
});


/* ============================================================
   KEYBOARD NAVIGATION
============================================================ */

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (drawerOpen) {
            closeDrawer();
        } else if (detailView?.classList.contains("is-open")) {
            closeDetail();
        }
    }

    if (!detailView?.classList.contains("is-open")) return;

    if (event.key === "ArrowLeft") {
        goProject(-1);
    }

    if (event.key === "ArrowRight") {
        goProject(1);
    }
});


/* ============================================================
   INITIALIZATION
============================================================ */

function initializeSite() {
    // First section: dynamic studio hero.
    buildHero();

    // Portfolio grid and project archive.
    buildPortfolio();
    initializeScrollReveals();

    const currentYear = $("#currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    const workTotal = $("#workTotal");

    if (workTotal) {
        workTotal.textContent =
            `${pad(portfolioProjects.length)} projects`;
    }

    const hash = location.hash.match(/^#project-(\d+)$/);

    if (hash) {
        const target = projects[Number(hash[1]) - 1];

        if (target) {
            selectProject(Number(hash[1]) - 1);
        }
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeSite);
} else {
    initializeSite();
}
