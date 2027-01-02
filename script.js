/* =========================================================
   ESW WEBSITE CONTENT

   FUTURE OFFICERS:
   EDIT THIS SECTION TO UPDATE THE WEBSITE.

   You generally do NOT need to edit anything below
   "END EDITABLE SECTION."
   ========================================================= */


/* ---------------------------------------------------------
   IMPORTANT LINKS
   --------------------------------------------------------- */

const websiteLinks = {

  membershipForm:
    "https://forms.google.com",

  calendar:
    "#",

  email:
    "yourclub@example.edu",

  instagram:
    "#",

  linkedin:
    "#"

};


/* ---------------------------------------------------------
   NEXT GENERAL MEETING

   Change these four lines whenever the meeting changes.
   --------------------------------------------------------- */

const nextMeeting = {

  name: "General Meeting",

  date: "Thursday, September 24",

  time: "6:00 PM",

  location: "Room TBD"

};


/* ---------------------------------------------------------
   UPCOMING EVENTS

   Copy an event block to add another event.

   Example:

   {
      date: "OCT 15",
      name: "Event Name",
      details: "6:00 PM · Location",
      description: "Short description."
   },

   --------------------------------------------------------- */

const events = [

  {
    date: "SEP 24",

    name: "General Meeting",

    details: "6:00 PM · Room TBD",

    description:
      "Meet ESW members, hear project updates, and learn how to get involved."
  },

  {
    date: "OCT 03",

    name: "Project Workday",

    details: "10:00 AM · Location TBD",

    description:
      "Spend the morning working alongside one of our project teams."
  },

  {
    date: "OCT 15",

    name: "Sustainability Speaker Night",

    details: "6:30 PM · Location TBD",

    description:
      "Hear from professionals working at the intersection of engineering and sustainability."
  }

];


/* ---------------------------------------------------------
   PROJECTS

   Add, remove, or rename projects here.
   --------------------------------------------------------- */

const projects = [

  /* 01 — AQUAPONICS */

  {
    name: "Aquaponics",

    photo: "media/projects/aquaponics/aquaponics%20front.jpg",

    alt: "ESW Aquaponics Project",

    description:
      "Explore sustainable food systems through hands-on aquaponics design, experimentation, and education.",

    details: `
      OUR PROJECT

      Write your full project description here.

      THE CHALLENGE

      Explain the environmental problem you are addressing.

      OUR APPROACH

      Describe your engineering design and solutions.

      CURRENT PROGRESS

      Explain what your team has accomplished so far.

      GET INVOLVED

      Include meeting information and how to join.
    `
  },

  /* 02 — ECOBOTS */

  {
    name: "EcoBots",

    photo: "",

    alt: "",

    description: "",

    details: ""
  },

  /* 03 — GLASS RECYCLING */

  {
    name: "Glass Recycling",

    photo: "",

    alt: "",

    description: "",

    details: ""
  },

  /* 04 — STORMWATER FILTRATION */

  {
    name: "Stormwater Filtration",

    photo: "",

    alt: "",

    description: "",

    details: ""
  },

  /* 05 — SOLAR-POWERED SMOOTHIE CART */

  {
    name: "Solar-Powered Smoothie Cart",

    photo: "",

    alt: "",

    description: "",

    details: ""
  },

  /* 06 — NET PROJECT */

  {
    name: "NET Project",

    photo: "",

    alt: "",

    description: "",

    details: ""
  },

  /* 07 — HOW TO START A PROJECT */

  {
    name: "How to Start a Project",

    photo: "",

    alt: "",

    description:
      "Have an idea for a new sustainability project?",

    details: ""
  }

];


/* ---------------------------------------------------------
   OFFICERS

   Later we can add:
   photo: "images/officers/name.jpg"

   For now the website automatically creates initials.
   --------------------------------------------------------- */

const officers = [

  {
    name: "Officer Name",
    role: "Co-President"
  },

  {
    name: "Officer Name",
    role: "Co-President"
  },

  {
    name: "Officer Name",
    role: "VP Internal"
  },

  {
    name: "Officer Name",
    role: "VP External"
  },

  {
    name: "Officer Name",
    role: "VP Projects"
  },

  {
    name: "Officer Name",
    role: "Treasurer"
  },

  {
    name: "Officer Name",
    role: "Secretary"
  }

];


/* =========================================================
   END EDITABLE SECTION

   Future officers usually should not need to change
   anything below this line.
   ========================================================= */



/* =========================================================
   CREATE PROJECT CARDS
   ========================================================= */

const projectsGrid =
  document.getElementById("projects-grid");


projects.forEach((project, index) => {

  const projectCard =
    document.createElement("article");

  projectCard.className = "project-card";


  const number =
    String(index + 1).padStart(2, "0");


  projectCard.innerHTML = `

    <span class="project-number">
      ${number}
    </span>

    <h3>
      ${project.name}
    </h3>

    <p>
      ${project.description}
    </p>

  `;


  projectsGrid.appendChild(projectCard);

});


/* =========================================================
   CREATE EVENTS
   ========================================================= */

const eventsList =
  document.getElementById("events-list");


events.forEach(event => {

  const eventElement =
    document.createElement("article");

  eventElement.className = "event";


  eventElement.innerHTML = `

    <div class="event-date">
      ${event.date}
    </div>

    <div>

      <h3>
        ${event.name}
      </h3>

      <strong>
        ${event.details}
      </strong>

      <p>
        ${event.description}
      </p>

    </div>

  `;


  eventsList.appendChild(eventElement);

});


/* =========================================================
   CREATE OFFICERS
   ========================================================= */

const officersGrid =
  document.getElementById("officers-grid");


officers.forEach(officer => {

  const officerCard =
    document.createElement("article");

  officerCard.className = "officer";


  const initials =
    officer.name
      .split(" ")
      .map(word => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();


  officerCard.innerHTML = `

    <div class="officer-photo">
      ${initials}
    </div>

    <h3>
      ${officer.name}
    </h3>

    <p>
      ${officer.role}
    </p>

  `;


  officersGrid.appendChild(officerCard);

});


/* =========================================================
   NEXT MEETING
   ========================================================= */

document.getElementById("next-meeting-name").textContent =
  nextMeeting.name;

document.getElementById("next-meeting-date").textContent =
  nextMeeting.date;

document.getElementById("next-meeting-time").textContent =
  nextMeeting.time;

document.getElementById("next-meeting-location").textContent =
  nextMeeting.location;


/* =========================================================
   LINKS
   ========================================================= */

document.getElementById("membership-link").href =
  websiteLinks.membershipForm;

document.getElementById("calendar-link").href =
  websiteLinks.calendar;

document.getElementById("instagram-link").href =
  websiteLinks.instagram;

document.getElementById("linkedin-link").href =
  websiteLinks.linkedin;


const emailAddress =
  `mailto:${websiteLinks.email}`;


document.getElementById("email-link").href =
  emailAddress;

document.getElementById("footer-email").href =
  emailAddress;


/* =========================================================
   COPYRIGHT YEAR
   ========================================================= */

document.getElementById("year").textContent =
  new Date().getFullYear();


/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */

const navToggle =
  document.querySelector(".nav-toggle");

const navMenu =
  document.querySelector(".nav-menu");


navToggle.addEventListener("click", () => {

  const open =
    navMenu.classList.toggle("open");

  navToggle.setAttribute(
    "aria-expanded",
    String(open)
  );

  document.body.classList.toggle(
    "menu-open",
    open
  );

});


document
  .querySelectorAll(".nav-menu a")
  .forEach(link => {

    link.addEventListener("click", () => {

      navMenu.classList.remove("open");

      navToggle.setAttribute(
        "aria-expanded",
        "false"
      );

      document.body.classList.remove(
        "menu-open"
      );

    });

     /* =========================================================
   LIVE GOOGLE CALENDAR
   ========================================================= */

;(() => {

  const calendarID = "eswutstorage@gmail.com";

  const calendarURL =
    "https://calendar.google.com/calendar/embed?" +
    "src=" + encodeURIComponent(calendarID) +
    "&ctz=America%2FChicago" +
    "&showTitle=0" +
    "&showPrint=0" +
    "&showCalendars=0" +
    "&showTz=0" +
    "&showTabs=0" +
    "&color=%23315c45";

  const eventsLayout = document.querySelector(
    "#events .events-layout"
  );

  if (!eventsLayout) return;

  eventsLayout.className = "live-events-layout";

  eventsLayout.innerHTML = `

    <!-- LEFT: UPCOMING EVENTS -->

    <div class="upcoming-panel">

      <p class="upcoming-label">
        ESW AT UT AUSTIN
      </p>

      <h3>Upcoming events.</h3>

      <iframe
        class="agenda-calendar"
        title="Upcoming ESW events"
        src="${calendarURL}&mode=AGENDA">
      </iframe>

      <a
        class="subscribe-calendar"
        href="https://calendar.google.com/calendar/r?cid=${encodeURIComponent(calendarID)}"
        target="_blank"
        rel="noopener">

        Add to Google Calendar ↗

      </a>

    </div>

    <!-- RIGHT: MONTHLY CALENDAR -->

    <div class="monthly-panel">

      <iframe
        class="monthly-calendar"
        title="ESW monthly calendar"
        src="${calendarURL}&mode=MONTH">
      </iframe>

    </div>

  `;

  // Refresh every five minutes

  setInterval(() => {

    if (document.hidden) return;

    eventsLayout.querySelectorAll("iframe").forEach(frame => {

      if (document.activeElement !== frame) {
        frame.src = frame.src;
      }

    });

  }, 300000);

})();

  });



/* =========================================================
   CUSTOM LIVE GOOGLE CALENDAR EVENTS
   ========================================================= */

;(() => {

  /* PASTE YOUR GOOGLE API KEY BETWEEN THE QUOTATION MARKS */

  const apiKey = "AIzaSyA-WSZLA8UMm7_eIs5EVPOLB7vHD-GHZ_U";

  const calendarID = "eswutstorage@gmail.com";

  const timeZone = "America/Chicago";

  const eventCount = 3;


  /* =========================================================
     LOCATE EXISTING CALENDAR
     ========================================================= */

  const agenda = document.querySelector(
    ".upcoming-panel .agenda-calendar"
  );

  if (!agenda) return;

  const eventList = document.createElement("div");

  eventList.className = "custom-event-list";


  /* =========================================================
     CUSTOM EVENT STYLING
     ========================================================= */

  const styles = document.createElement("style");

  styles.textContent = `

    .custom-event-list {

      display: flex;

      flex-direction: column;

      flex: 1;

      margin: 1rem 0;

      border-bottom: 1px solid rgba(255,255,255,0.25);

    }

    .custom-event {

      display: grid;

      grid-template-columns: 60px minmax(0, 1fr) 20px;

      align-items: center;

      gap: 1.5rem;

      flex: 1;

      padding: 2rem 0;

      border-top: 1px solid rgba(255,255,255,0.25);

      text-decoration: none;

      color: var(--cream-light);

      transition: opacity 0.25s ease;

    }

    .custom-event:hover {

      opacity: 0.75;

    }

    .custom-event-date {

      text-align: center;

    }

    .custom-event-month {

      display: block;

      font-size: 0.85rem;

      font-weight: 700;

      letter-spacing: 0.12em;

      text-transform: uppercase;

      color: var(--sage-light);

      margin-bottom: 0.25rem;

    }

    .custom-event-day {

      display: block;

      font-family: "Manrope", sans-serif;

      font-size: 2.4rem;

      font-weight: 700;

      line-height: 1;

      letter-spacing: -0.04em;

      color: var(--cream-light);

    }

    .custom-event-title {

      display: block;

      font-family: "Manrope", sans-serif;

      font-size: 1.45rem;

      font-weight: 700;

      letter-spacing: -0.035em;

      line-height: 1.25;

      color: var(--cream-light);

      margin-bottom: 0.5rem;

      overflow-wrap: anywhere;

    }

    .custom-event-time {

      display: block;

      font-size: 0.95rem;

      line-height: 1.5;

      color: var(--sage-light);

      overflow-wrap: anywhere;

    }

    .custom-event-arrow {

      font-size: 1.5rem;

      color: var(--sage-light);

      transition: transform 0.25s ease;

    }

    .custom-event:hover .custom-event-arrow {

      transform: translate(3px, -3px);

    }

    .no-upcoming-events {

      color: var(--sage-light);

      font-size: 1.1rem;

      padding: 2rem 0;

    }

    @media (max-width: 600px) {

      .custom-event {

        grid-template-columns: 45px minmax(0, 1fr) 16px;

        gap: 1rem;

        padding: 1.5rem 0;

      }

      .custom-event-day {

        font-size: 2rem;

      }

      .custom-event-title {

        font-size: 1.2rem;

      }

      .custom-event-time {

        font-size: 0.9rem;

      }

    }

  `;

  document.head.appendChild(styles);


  /* =========================================================
     LOAD EVENTS FROM GOOGLE CALENDAR
     ========================================================= */

  async function loadCalendarEvents() {

    if (document.hidden) return;

    try {

      const parameters = new URLSearchParams({

        timeMin: new Date().toISOString(),

        singleEvents: "true",

        orderBy: "startTime",

        maxResults: eventCount,

        timeZone: timeZone

      });

      const url =
        "https://www.googleapis.com/calendar/v3/calendars/" +
        encodeURIComponent(calendarID) +
        "/events?" +
        parameters;

      const response = await fetch(url, {

        headers: {

          "X-Goog-Api-Key": apiKey

        }

      });

      if (!response.ok) {

        throw new Error(
          "Google Calendar error: " + response.status
        );

      }

      const data = await response.json();

      const upcomingEvents = data.items || [];

      eventList.replaceChildren();


      /* NO UPCOMING EVENTS */

      if (upcomingEvents.length === 0) {

        eventList.innerHTML = `

          <p class="no-upcoming-events">
            No upcoming events. Check back soon!
          </p>

        `;

      }


      /* CREATE EACH EVENT */

      upcomingEvents.forEach(event => {

        const start = new Date(

          event.start.dateTime ||

          event.start.date + "T12:00:00Z"

        );

        const month = start.toLocaleDateString("en-US", {

          month: "short",

          timeZone: timeZone

        });

        const day = start.toLocaleDateString("en-US", {

          day: "2-digit",

          timeZone: timeZone

        });

        const weekday = start.toLocaleDateString("en-US", {

          weekday: "long",

          timeZone: timeZone

        });

        const time = event.start.dateTime

          ? start.toLocaleTimeString("en-US", {

              hour: "numeric",

              minute: "2-digit",

              hour12: true,

              timeZone: timeZone

            })

          : "All day";


        /* CLEAN UP EVENT TITLES */

        const originalTitle = event.summary || "ESW Event";

        const tentative =
          /^tentative\s*:/i.test(originalTitle) ||
          event.status === "tentative";

        const title = originalTitle

          .replace(/^tentative\s*:\s*/i, "")

          .replace(/!{2,}$/, "");


        /* CREATE EVENT INFORMATION */

        const information = [weekday, time];

        if (tentative) {

          information.push("Tentative");

        }

        if (event.location) {

          information.push(event.location);

        }


        /* CREATE CLICKABLE EVENT */

        const eventCard = document.createElement("a");

        eventCard.className = "custom-event";

        eventCard.href = event.htmlLink || agenda.src;

        eventCard.target = "_blank";

        eventCard.rel = "noopener noreferrer";

        eventCard.innerHTML = `

          <div class="custom-event-date">

            <span class="custom-event-month"></span>

            <span class="custom-event-day"></span>

          </div>

          <div class="custom-event-information">

            <span class="custom-event-title"></span>

            <span class="custom-event-time"></span>

          </div>

          <span class="custom-event-arrow" aria-hidden="true">
            ↗
          </span>

        `;

        eventCard.querySelector(
          ".custom-event-month"
        ).textContent = month;

        eventCard.querySelector(
          ".custom-event-day"
        ).textContent = day;

        eventCard.querySelector(
          ".custom-event-title"
        ).textContent = title;

        eventCard.querySelector(
          ".custom-event-time"
        ).textContent = information.join(" · ");

        eventList.appendChild(eventCard);

      });


      /* REPLACE WHITE GOOGLE AGENDA */

      if (agenda.isConnected) {

        agenda.replaceWith(eventList);

      }

    } catch (error) {

      console.error("ESW Calendar:", error);

      // Restore the original calendar if the API fails.

      if (eventList.isConnected) {

        eventList.replaceWith(agenda);

      }

    }

  }


  /* =========================================================
     AUTOMATIC REFRESH EVERY FIVE MINUTES
     ========================================================= */

  loadCalendarEvents();

  setInterval(loadCalendarEvents, 300000);

  document.addEventListener("visibilitychange", () => {

    if (!document.hidden) {

      loadCalendarEvents();

    }

  });

})();

/* =========================================================
   COMMUNITY POSTCARDS
   ========================================================= */

;(() => {

  /* EDIT YOUR PHOTOS AND CAPTIONS HERE */

  const photos = [

    [
      "media/community/hiking.jpg",
      "A Saturday on the trail"
    ],

    [
      "media/community/austin.jpg",
      "Campus after dark"
    ],

    [
      "media/community/workday.jpg",
      "A day in the greenhouse"
    ]

  ];


  /* =========================================================
     CREATE POSTCARD SECTION
     ========================================================= */

  const grid = document.querySelector(
    "#community .photo-grid"
  );

  if (!grid || photos.length < 3) return;

  grid.parentElement.classList.add("esw-album");

  grid.className = "album";

  grid.innerHTML = `

    <button
      type="button"
      class="deck"
      aria-label="Show next postcard">
    </button>

    <div class="arrows">

      <button
        type="button"
        aria-label="Previous postcard">
        ←
      </button>

      <button
        type="button"
        aria-label="Next postcard">
        →
      </button>

    </div>

    <span role="status" class="album-status"></span>

  `;


  /* =========================================================
     POSTCARD STYLING
     ========================================================= */

  const style = document.createElement("style");

  style.textContent = `

    @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500&display=swap');

    #community {
      overflow: clip;
    }

    .esw-album {

      display: grid;

      grid-template-columns: 0.86fr 1.14fr;

      align-items: center;

      gap: 6%;

    }

    .esw-album .community-heading {

      margin: 0;

    }

    .esw-album h2 {

      max-width: 6.6em;

      text-wrap: balance;

    }

    .esw-album .community-heading p:last-child {

      max-width: 43ch;

    }

    .esw-album .album {

      min-width: 0;

      text-align: center;

    }

    .album button {

      background: none;

      border: none;

      color: #fff6e8;

      cursor: pointer;

      padding: 0;

    }

    .album button:focus-visible {

      outline: 2px solid #e6bd85;

      outline-offset: 8px;

    }


    /* POSTCARD STACK */

    .album .deck {

      display: block;

      position: relative;

      width: 91%;

      margin: 5% auto 0;

      aspect-ratio: 1.38;

      isolation: isolate;

      touch-action: pan-y pinch-zoom;

      user-select: none;

      container-type: inline-size;

    }


    /* INDIVIDUAL POSTCARDS */

    .album .print {

      position: absolute;

      inset: 0;

      background: #EEDDBF;

      padding: 2.5% 2.5% 0;

      box-shadow:
        0 9px 24px #1d0c0640,
        0 2px 5px #0002;

      border-radius: 3px;

      pointer-events: none;

    }


    /* TEMPORARY LANDSCAPE IF PHOTO IS MISSING */

    .album .scenery {

      display: block;

      height: 86%;

      overflow: hidden;

      background:

        radial-gradient(
          ellipse 82% 65% at 15% 116%,
          #285747 98%,
          transparent 99%
        ),

        radial-gradient(
          ellipse 80% 75% at 95% 120%,
          #719074 98%,
          transparent 99%
        ),

        radial-gradient(
          circle at 64% 34%,
          #fff2c3 10%,
          transparent 10.4%
        ),

        linear-gradient(
          var(--sky),
          #f3cc95
        );

    }

    .album img {

      width: 100%;

      height: 100%;

      object-fit: cover;

    }


    /* HANDWRITTEN CAPTIONS */

    .album .note {

      display: flex;

      align-items: center;

      justify-content: space-between;

      height: 14%;

      padding: 0 1%;

      color: #284d3b;

      font-family: "Caveat", cursive;

      font-size: 4.6cqw;

      font-weight: 500;

      line-height: 1;

    }

    .album .note small {

      font-size: 3.6cqw;

    }


    /* NAVIGATION ARROWS */

    .album .arrows {

      display: flex;

      justify-content: center;

      gap: 1.5rem;

      margin-top: 10%;

    }

    .album .arrows button {

      width: 50px;

      height: 48px;

      font: 32px/1 Arial, sans-serif;

      transition: color 0.2s ease;

    }

    .album .arrows button:hover {

      color: var(--sage);

    }

    .album-status {

      position: absolute;

      width: 1px;

      height: 1px;

      overflow: hidden;

      clip-path: inset(50%);

    }


    /* MOBILE */

    @media (max-width: 820px) {

      .esw-album {

        grid-template-columns: 100%;

        gap: 2rem;

      }

      .esw-album .album {

        width: min(100%, 580px);

        margin: auto;

      }

    }

  `;

  document.head.append(style);


  /* =========================================================
     GENERATE POSTCARDS
     ========================================================= */

  const deck = grid.querySelector(".deck");

  const n = photos.length;

  const pad = x => String(x).padStart(2, "0");

  const cards = photos.map(([src, label], i) => {

    const card = document.createElement("span");

    card.className = "print";

    card.setAttribute("aria-hidden", "true");

    card.style.setProperty(
      "--sky",
      ["#81b5b2", "#51476e", "#df8c5d"][i % 3]
    );

    card.innerHTML = `

      <span class="scenery"></span>

      <span class="note"></span>

    `.trim();

    const img = new Image();

    img.alt = "";

    img.onerror = () => img.remove();

    card.firstChild.append(img);

    img.src = src;

    const counter = document.createElement("small");

    counter.textContent =
      pad(i + 1) + " / " + pad(n);

    card.lastChild.append(label, counter);

    deck.append(card);

    return card;

  });


  /* =========================================================
     POSTCARD POSITIONS
     ========================================================= */

  const poses = [

    "translate(2%, 0%) rotate(3deg)",

    "translate(-2%, 0%) rotate(-3deg)",

    "translate(-4%, 3%) rotate(-9deg)"

  ];

  const reduced = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let index = 0;

  let busy = false;


  function arrange() {

    cards.forEach((card, i) => {

      const depth = (i - index + n) % n;

      card.hidden = depth > 2;

      card.style.zIndex = 3 - depth;

      card.style.transform = poses[depth] || "";

      card.lastChild.style.visibility =
        depth ? "hidden" : "visible";

    });

    grid.querySelector(".album-status").textContent =
      photos[index][1] + ", " + (index + 1) + " of " + n;

  }

  arrange();


  /* =========================================================
     SCROLL ENTRANCE ANIMATION
     ========================================================= */

  const reveal = new IntersectionObserver(([entry]) => {

    if (!entry.isIntersecting) return;

    reveal.disconnect();

    if (!reduced.matches && !busy) {

      cards.slice(0, 3).forEach((card, i) => {

        card.animate(

          [

            {
              transform:
                "translate(0%, 7%) rotate(0deg)"
            },

            {
              transform: poses[i]
            }

          ],

          {

            duration: 780,

            easing: "cubic-bezier(.2,.8,.25,1.12)"

          }

        );

      });

    }

  });

  reveal.observe(deck);


  /* =========================================================
     POSTCARD SHUFFLE ANIMATION
     ========================================================= */

  async function turn(step) {

    if (busy) return;

    const old = index;

    index = (index + step + n) % n;

    if (reduced.matches) return arrange();

    busy = true;

    const top = cards[step > 0 ? old : index];

    const slide = [

      {

        transform: poses[0],

        opacity: 1

      },

      {

        transform:
          "translate(13%, -8%) rotate(10deg)",

        opacity: 1,

        offset: 0.5

      },

      {

        transform:
          "translate(34%, -11%) rotate(17deg)",

        opacity: 0

      }

    ];

    const options = {

      duration: 360,

      easing: "ease-in-out"

    };

    try {

      if (step > 0) {

        await top.animate(
          slide,
          options
        ).finished;

      }

      arrange();

      for (let d = 0; d < 3; d++) {

        const card = cards[(index + d) % n];

        if (card === top && step < 0) continue;

        card.animate(

          [

            {

              transform: poses[d + step] || poses[2],

              opacity: d + step > 2 ? 0 : 1

            },

            {

              transform: poses[d],

              opacity: 1

            }

          ],

          {

            duration: 360,

            easing: "cubic-bezier(.2,.85,.3,1.1)"

          }

        );

      }

      if (step < 0) {

        await top.animate(

          slide,

          {
            ...options,
            direction: "reverse"
          }

        ).finished;

      } else {

        await new Promise(
          done => setTimeout(done, 360)
        );

      }

    } finally {

      busy = false;

    }

  }


  /* =========================================================
     ARROW CONTROLS
     ========================================================= */

  const [prev, next] = grid.querySelectorAll(
    ".arrows button"
  );

  prev.onclick = () => turn(-1);

  next.onclick = () => turn(1);

  grid.onkeydown = e => {

    if (
      e.key === "ArrowLeft" ||
      e.key === "ArrowRight"
    ) {

      e.preventDefault();

      turn(e.key === "ArrowRight" ? 1 : -1);

    }

  };


  /* =========================================================
     CLICK AND SWIPE CONTROLS
     ========================================================= */

  let start;

  let swiped = false;

  deck.onpointerdown = e => {

    if (!e.isPrimary) return;

    start = e.clientX;

    swiped = false;

    deck.setPointerCapture(e.pointerId);

  };

  deck.onpointerup = e => {

    if (!e.isPrimary) return;

    const dx = e.clientX - start;

    if (Math.abs(dx) > 35) {

      swiped = true;

      turn(dx < 0 ? 1 : -1);

    }

  };

  deck.onclick = e => {

    if (!swiped || !e.detail) turn(1);

  };

})();

/* =========================================================
   COMBINED JOIN SECTION AND FOOTER
   ========================================================= */

;(() => {

  /* SOCIAL LINKS */

  const socialLinks = {

    linkedin:
      "https://www.linkedin.com/company/engineersforasustainableworldutaustin/",

    instagram:
      "https://www.instagram.com/eswut/",

    email:
      "mailto:eswut.engr@gmail.com",

    slack:
      "https://esw-utexas.slack.com"

  };


  /* REMOVE OLD JOIN SECTION */

  document.querySelector(".join-section")?.remove();

  const footer = document.querySelector(".site-footer");

  if (!footer) return;

  footer.id = "join";

  footer.className = "esw-footer";


 /* =========================================================
   ESW FOOTER
   ========================================================= */

;(() => {

  /* EDIT SOCIAL LINKS HERE */

  const socialLinks = {

    linktree:
      "https://linktr.ee/eswut",

    linkedin:
      "https://www.linkedin.com/company/engineersforasustainableworldutaustin/",

    instagram:
      "https://www.instagram.com/eswut/",

    slack:
      "https://esw-utexas.slack.com",

    email:
      "mailto:eswut.engr@gmail.com"

  };


  /* LOAD SOCIAL MEDIA ICONS */

  const iconStyles = document.createElement("link");

  iconStyles.rel = "stylesheet";

  iconStyles.href =
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";

  document.head.appendChild(iconStyles);


  /* REMOVE OLD JOIN SECTION */

  const footer = document.querySelector(".site-footer");

  if (!footer) return;

  document.querySelector(".join-section")?.remove();

  footer.id = "join";

  footer.className = "esw-footer";


  /* CREATE FOOTER */

  footer.innerHTML = `

    <div class="container">

      <div class="esw-footer-top">


        <!-- LEFT: MISSION STATEMENT -->

        <div class="esw-footer-intro">

          <p class="esw-footer-label">
            ENGINEERS FOR A SUSTAINABLE WORLD
          </p>

          <h2>
            You don't need to be an engineer
            to engineer change.
          </h2>

          <p class="esw-footer-description">
            Open to all majors, backgrounds,
            and experience levels.
          </p>

        </div>


        <!-- MIDDLE: NAVIGATION -->

        <nav class="esw-footer-nav"
             aria-label="Footer navigation">

          <a href="#about">About</a>

          <a href="#projects">Projects</a>

          <a href="#events">Events</a>

          <a href="#community">Community</a>

        </nav>


        <!-- RIGHT: JOIN -->

        <div class="esw-footer-actions">

          <a
            class="esw-linktree-button"
            href="${socialLinks.linktree}"
            target="_blank"
            rel="noopener noreferrer">

            Join ESW

            <i class="fa-solid fa-arrow-up-right-from-square"
               aria-hidden="true"></i>

          </a>

          <a
            class="esw-contact-link"
            href="${socialLinks.email}">

            Contact us ↗

          </a>

        </div>

      </div>


      <!-- BOTTOM SECTION -->

      <div class="esw-footer-bottom">

        <div class="esw-footer-left">

          <p class="esw-copyright">
            © ${new Date().getFullYear()} ESW at UT Austin
          </p>


          <!-- SOCIAL MEDIA ICONS -->

          <div class="esw-socials">

            <a href="${socialLinks.instagram}"
               target="_blank"
               rel="noopener noreferrer"
               aria-label="Instagram">

              <i class="fa-brands fa-instagram"
                 aria-hidden="true"></i>

            </a>

            <a href="${socialLinks.linkedin}"
               target="_blank"
               rel="noopener noreferrer"
               aria-label="LinkedIn">

              <i class="fa-brands fa-linkedin"
                 aria-hidden="true"></i>

            </a>

            <a href="${socialLinks.slack}"
               target="_blank"
               rel="noopener noreferrer"
               aria-label="Slack">

              <i class="fa-brands fa-slack"
                 aria-hidden="true"></i>

            </a>

            <a href="${socialLinks.email}"
               aria-label="Email">

              <i class="fa-solid fa-envelope"
                 aria-hidden="true"></i>

            </a>

          </div>

        </div>


        <!-- RIGHT WORDMARK -->

        <a href="#home"
           class="esw-footer-logo"
           aria-label="Back to home">

          ESW

        </a>

      </div>

    </div>

  `;

})();
