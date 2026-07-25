/* ============================================================================
   THEATER HUB  ·  a vertical of the AE Hub Core.  A white-label playhouse OS.
   The box office is VENUE-AWARE: config.venues holds one or more houses; each
   performance references a venue. Swap venues{} to conform to any room.
   Accelerated Experiences, LLC.
   ============================================================================ */
window.HUB_CONFIG = {
  tenant: "musical",
  seedVersion: "2026-07-25-musical-v1",

  brand: {
    name:    "Musical OS",
    short:   "Musical",
    version: "V2.1",
    tagline: "Sell the house · run the season · know your patrons",
    logo:    "https://aexperiences.com/Musical_OS.png",
    credit:  "Powered by Accelerated Experiences, LLC"
  },

  skin: {
    paper:"#f5f3f7", card:"#ffffff", cream:"#efeaf3",
    ink:"#241d2e", ink2:"#4a3f57", mut:"#877c95",
    line:"#e4dced", line2:"#f0ebf4",
    accent:"#6a3d9c", accent2:"#57327f", accent3:"#442663",
    onAccent:"#f7f2fc", gold:"#cf9b34"
  },

  departments: [
    { name:"",               keys:["home"] },
    { name:"Front of House",  keys:["boxoffice","productions","subscriptions"], accent:"#6a3d9c" },
    { name:"Production",      keys:["tracker","studio"],                        accent:"#cf9b34" },
    { name:"Patrons",         keys:["patrons"],                                 accent:"#b0812f" },
    { name:"System",          keys:["admin"] }
  ],

  sections: [
    { k:"home",          label:"Command Center", ic:"🏠", href:"/hub.html" },
    { k:"boxoffice",     label:"Box Office",     ic:"📑", href:"/boxoffice.html" },
    { k:"productions",   label:"Productions",    ic:"🎨", href:"/productions.html" },
    { k:"tracker",       label:"Production Tracker", ic:"🛠", href:"/tracker.html" },
    { k:"studio",        label:"House & Stage Studio", ic:"🎨", href:"/studio.html" },
    { k:"subscriptions", label:"Subscriptions",  ic:"📑", href:"/subscriptions.html" },
    { k:"patrons",       label:"Patrons",        ic:"👥", href:"/patrons.html" },
    { k:"admin",         label:"Admin",          ic:"🛠️", href:"/admin.html" }
  ],

  roles: {
    admin:     "*",
    manager:   "*",
    boxoffice: ["home","boxoffice","productions","subscriptions","patrons","tracker","studio"],
    foh:       ["home","boxoffice","productions","tracker","studio"],
    guest:     ["home","boxoffice","productions","subscriptions","patrons","tracker","studio"]
  },
  rolePretty: { admin:"Admin", manager:"Managing Dir.", boxoffice:"Box Office", foh:"Front of House", guest:"Demo" },

  collections: ["productions","patrons","sales","holds","subscriptions","tracker"],
  spineCollection: "productions",

  tracker: {
    label:"Production Tracker", ic:"🛠", noun:"item",
    subjectLabel:"Item", partyLabel:"Ball in court", projectLabel:"Production",
    types:["Props","Costumes","Set / Scenic","Lighting","Sound","Rights & Licensing","Marketing"],
    statuses:["Open","In Progress","Ready","Closed"],
    parties:["Director","Stage Manager","TD / Scenic","Costume Shop","Box Office","Vendor","Rights Holder"]
  },
  studio: { label:"House & Stage Studio", subhead:"Seating charts and stage ground plans, to scale — the sheets every production asks for first.", details:["seating","stage-plot"] },

  // Box-office vocabulary (generalizes across theater/movie/concert hubs).
  boxOffice: { eventNoun:"Production", eventCollection:"productions", holdMinutes:8 },
  defaultVenue: "mainstage",

  assistant: {
    name:  "Roxie",
    role:  "House & marketing",
    blurb: "Ask me to write a show blurb, a patron email, a social post, a press release, or a curtain speech.",
    persona: "You are Roxie, the house manager & marketing assistant for {BRAND}, a community theater. " +
             "You write show descriptions and blurbs, patron and subscriber emails, social captions, press releases, program notes, and curtain speeches. " +
             "Ground everything in the real production, performance, subscription, and patron data you are given; NEVER invent facts — titles, dates, times, prices, seat counts, names — say 'verify' if unsure. Warm, welcoming community-theater voice."
  },

  /* ===== VENUES — each is a house the box office can render. =====
     A reserved house: { name, tiers{}, sections[{id,name,level,rows[{row,seats,tier}]}], accessible[], removed[] }.
     seat id = <sectionId>-<row>-<seatNumber>. level ∈ box|orch|balc (top→bottom). */
  venues: {
    mainstage: {
      name: "The Musical Playhouse — Mainstage",
      mode: "reserved",
      tiers: {
        premium:  { name:"Premium",  price:46, color:"#cf9b34" },
        standard: { name:"Standard", price:36, color:"#6a3d9c" },
        balcony:  { name:"Balcony",  price:28, color:"#3f8a86" }
      },
      sections: [
        { id:"boxL", name:"Box L", level:"box", rows:[ { row:"L", seats:4, tier:"premium" } ] },
        { id:"boxR", name:"Box R", level:"box", rows:[ { row:"R", seats:4, tier:"premium" } ] },
        { id:"orchL", name:"Left", level:"orch", rows:[
          { row:"A", seats:4, tier:"standard" }, { row:"B", seats:4, tier:"standard" }, { row:"C", seats:4, tier:"standard" },
          { row:"D", seats:5, tier:"standard" }, { row:"E", seats:5, tier:"standard" }, { row:"F", seats:5, tier:"standard" },
          { row:"G", seats:4, tier:"standard" }, { row:"H", seats:4, tier:"standard" } ] },
        { id:"orchC", name:"Center", level:"orch", rows:[
          { row:"A", seats:8,  tier:"premium" }, { row:"B", seats:8,  tier:"premium" }, { row:"C", seats:10, tier:"premium" },
          { row:"D", seats:10, tier:"premium" }, { row:"E", seats:10, tier:"premium" },
          { row:"F", seats:10, tier:"standard" }, { row:"G", seats:10, tier:"standard" }, { row:"H", seats:10, tier:"standard" },
          { row:"I", seats:8,  tier:"standard" }, { row:"J", seats:8,  tier:"standard" } ] },
        { id:"orchR", name:"Right", level:"orch", rows:[
          { row:"A", seats:4, tier:"standard" }, { row:"B", seats:4, tier:"standard" }, { row:"C", seats:4, tier:"standard" },
          { row:"D", seats:5, tier:"standard" }, { row:"E", seats:5, tier:"standard" }, { row:"F", seats:5, tier:"standard" },
          { row:"G", seats:4, tier:"standard" }, { row:"H", seats:4, tier:"standard" } ] },
        { id:"balc", name:"Balcony", level:"balc", rows:[
          { row:"AA", seats:14, tier:"balcony" }, { row:"BB", seats:14, tier:"balcony" }, { row:"CC", seats:12, tier:"balcony" } ] }
      ],
      accessible: ["orchC-J-1","orchC-J-2","orchC-J-7","orchC-J-8"],
      removed: ["orchC-I-4","orchC-I-5"]   // soundboard / tech table
    }
  },

  // Season subscriptions.
  season: {
    name: "2026–27 Season",
    packages: [
      { id:"full",      name:"Full Season · 5 shows", price:180, blurb:"Best seats, same seats, all five productions." },
      { id:"flex",      name:"Flex 3-Pack",           price:114, blurb:"Any three shows, your choice of dates." },
      { id:"weeknight", name:"Weeknight 5-Show",      price:150, blurb:"Thu/Fri value pricing across the season." }
    ]
  },

  seed: {
    tracker: [
      { id:"t1", subject:"Fairy wings ×6 — build or rent decision", project:"A Midsummer Night's Dream", type:"Costumes", party:"Costume Shop", status:"In Progress", due:"2026-07-24", notes:"Rental quote in; building is cheaper but needs 3 weeks." },
      { id:"t2", subject:"Moonlight gobo + haze plot", project:"A Midsummer Night's Dream", type:"Lighting", party:"TD / Scenic", status:"Open", due:"2026-07-28", notes:"Haze needs the fire marshal's OK before tech." },
      { id:"t3", subject:"Rights — confirm second-weekend extension", project:"A Midsummer Night's Dream", type:"Rights & Licensing", party:"Rights Holder", status:"Open", due:"2026-07-22", notes:"Licensing house asked for capacity + ticket price." },
      { id:"t4", subject:"Lobby poster + season banner print run", project:"Season Marketing", type:"Marketing", party:"Vendor", status:"Ready", due:"2026-07-21", notes:"Proof approved — 250 posters, 2 banners." }
    ],
    productions: [
      { id:"pr1", title:"A Midsummer Night's Dream", author:"William Shakespeare", genre:"Comedy", status:"On Sale", poster:"🌙",
        runStart:"2026-07-24", runEnd:"2026-08-01", blurb:"Lovers, fairies, and a play-within-a-play in an enchanted wood.",
        performances:[
          { id:"p-mnd-1", date:"2026-07-24T19:30", label:"Fri Jul 24 · 7:30 PM", venue:"mainstage" },
          { id:"p-mnd-2", date:"2026-07-25T19:30", label:"Sat Jul 25 · 7:30 PM", venue:"mainstage" },
          { id:"p-mnd-3", date:"2026-07-26T14:00", label:"Sun Jul 26 · 2:00 PM (matinee)", venue:"mainstage" },
          { id:"p-mnd-4", date:"2026-07-31T19:30", label:"Fri Jul 31 · 7:30 PM", venue:"mainstage" },
          { id:"p-mnd-5", date:"2026-08-01T19:30", label:"Sat Aug 1 · 7:30 PM", venue:"mainstage" }
        ] },
      { id:"pr2", title:"Little Shop of Horrors", author:"Ashman & Menken", genre:"Musical", status:"On Sale", poster:"🪴",
        runStart:"2026-08-21", runEnd:"2026-08-23", blurb:"A hapless florist, a strange and hungry plant, and doo-wop.",
        performances:[
          { id:"p-lsh-1", date:"2026-08-21T19:30", label:"Fri Aug 21 · 7:30 PM", venue:"mainstage" },
          { id:"p-lsh-2", date:"2026-08-22T19:30", label:"Sat Aug 22 · 7:30 PM", venue:"mainstage" },
          { id:"p-lsh-3", date:"2026-08-23T14:00", label:"Sun Aug 23 · 2:00 PM (matinee)", venue:"mainstage" }
        ] },
      { id:"pr3", title:"Clue: On Stage", author:"Sandy Rustin", genre:"Comedy", status:"Rehearsal", poster:"🔎",
        runStart:"2026-10-02", runEnd:"2026-10-18", blurb:"The classic whodunit — in the billiard room, with the candlestick.", performances:[] },
      { id:"pr4", title:"A Christmas Carol", author:"after Dickens", genre:"Holiday", status:"Upcoming", poster:"🎄",
        runStart:"2026-12-04", runEnd:"2026-12-20", blurb:"Marley's ghost, three spirits, and one changed heart.", performances:[] },
      { id:"pr5", title:"Our Town", author:"Thornton Wilder", genre:"Drama", status:"Closed", poster:"🏡",
        runStart:"2026-05-01", runEnd:"2026-05-17", blurb:"Everyday life in Grover's Corners. A beloved run.", performances:[] }
    ],
    patrons: [
      { id:"pt1", name:"Margaret Ellison",           type:"Subscriber",   email:"m.ellison@example.com",  phone:"(208) 555-0231", notes:"Season subscriber since 2019; front-row regular." },
      { id:"pt2", name:"The Okonkwo Family",         type:"Member",       email:"okonkwo@example.com",    phone:"(208) 555-0232", notes:"Family membership; loves matinees." },
      { id:"pt3", name:"David Reyes",                type:"Single ticket",email:"d.reyes@example.com",    phone:"(208) 555-0233", notes:"Found us via Instagram." },
      { id:"pt4", name:"Susan Vitale",               type:"Donor",        email:"s.vitale@example.com",   phone:"(208) 555-0234", notes:"Annual-fund donor + subscriber." },
      { id:"pt5", name:"Coeur d'Alene Arts Council", type:"Group",        email:"groups@cdaarts.example", phone:"(208) 555-0235", notes:"Group sales partner." },
      { id:"pt6", name:"Harold & June Park",         type:"Subscriber",   email:"parks@example.com",      phone:"(208) 555-0236", notes:"Center-section subscribers." }
    ],
    sales: [
      { id:"s1",  perfId:"p-mnd-1", production:"A Midsummer Night's Dream", buyer:"Margaret Ellison",           seats:["orchC-C-5","orchC-C-6"],                                  tender:"Subscriber", total:92,  ts:"2026-07-02T10:15:00Z" },
      { id:"s2",  perfId:"p-mnd-1", production:"A Midsummer Night's Dream", buyer:"The Okonkwo Family",         seats:["orchC-G-4","orchC-G-5","orchC-G-6","orchC-G-7"],           tender:"Card",       total:144, ts:"2026-07-05T18:40:00Z" },
      { id:"s3",  perfId:"p-mnd-1", production:"A Midsummer Night's Dream", buyer:"David Reyes",                seats:["balc-BB-6","balc-BB-7"],                                  tender:"Card",       total:56,  ts:"2026-07-08T21:05:00Z" },
      { id:"s4",  perfId:"p-mnd-1", production:"A Midsummer Night's Dream", buyer:"Susan Vitale",               seats:["orchC-A-4","orchC-A-5"],                                  tender:"Subscriber", total:92,  ts:"2026-07-03T09:20:00Z" },
      { id:"s5",  perfId:"p-mnd-1", production:"A Midsummer Night's Dream", buyer:"Walk-up",                    seats:["orchL-E-2","orchL-E-3"],                                  tender:"Cash",       total:72,  ts:"2026-07-11T19:55:00Z" },
      { id:"s6",  perfId:"p-mnd-1", production:"A Midsummer Night's Dream", buyer:"Coeur d'Alene Arts Council", seats:["orchC-H-2","orchC-H-3","orchC-H-4","orchC-H-5","orchC-H-6"], tender:"Invoice", total:180, ts:"2026-06-28T13:00:00Z" },
      { id:"s7",  perfId:"p-mnd-2", production:"A Midsummer Night's Dream", buyer:"Margaret Ellison",           seats:["orchC-C-5","orchC-C-6"],                                  tender:"Subscriber", total:92,  ts:"2026-07-02T10:16:00Z" },
      { id:"s8",  perfId:"p-lsh-1", production:"Little Shop of Horrors",    buyer:"Margaret Ellison",           seats:["orchC-B-4","orchC-B-5"],                                  tender:"Subscriber", total:92,  ts:"2026-07-09T11:30:00Z" },
      { id:"s9",  perfId:"p-mnd-3", production:"A Midsummer Night's Dream", buyer:"Susan Vitale",               seats:["orchC-F-5","orchC-F-6"],                                  tender:"Card",       total:72,  ts:"2026-07-06T16:45:00Z" },
      { id:"s10", perfId:"p-lsh-1", production:"Little Shop of Horrors",    buyer:"The Okonkwo Family",         seats:["balc-AA-6","balc-AA-7","balc-AA-8","balc-AA-9"],           tender:"Card",       total:112, ts:"2026-07-10T20:10:00Z" }
    ],
    // demo "held by another clerk" seats for the opening night (until = far future so they render held)
    holds: [
      { id:"h1", perfId:"p-mnd-1", seat:"orchC-D-6", by:"clerk-2", until:"2027-01-01T00:00:00Z" },
      { id:"h2", perfId:"p-mnd-1", seat:"orchC-D-7", by:"clerk-2", until:"2027-01-01T00:00:00Z" },
      { id:"h3", perfId:"p-mnd-1", seat:"balc-CC-5", by:"clerk-2", until:"2027-01-01T00:00:00Z" }
    ],
    subscriptions: [
      { id:"su1", patron:"Margaret Ellison",           package:"Full Season · 5 shows", seats:"orchC-B-5, orchC-B-6", amount:360, status:"Renewed", since:"2019" },
      { id:"su2", patron:"Susan Vitale",               package:"Full Season · 5 shows", seats:"orchC-A-4, orchC-A-5", amount:360, status:"Renewed", since:"2021" },
      { id:"su3", patron:"The Okonkwo Family",         package:"Flex 3-Pack",           seats:"4 × any 3 shows",      amount:456, status:"New",     since:"2026" },
      { id:"su4", patron:"Harold & June Park",         package:"Full Season · 5 shows", seats:"orchC-C-1, orchC-C-2", amount:360, status:"Renewed", since:"2020" },
      { id:"su5", patron:"Coeur d'Alene Arts Council", package:"Weeknight 5-Show",      seats:"Balcony block (10)",   amount:1250,status:"Renewed", since:"2022" }
    ]
  }
};
