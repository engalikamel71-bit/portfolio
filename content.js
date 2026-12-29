/* ============================================================
   content.js — the only file you need to edit.

   Everything on the site comes from this file: your details,
   the text of every project, and the list of images.

   To change a photo: replace the file in images/ and, if the
   file name changed, edit the "src" line for that image.
   To change a paragraph: edit the "summary" or "produced"
   lines. Nothing about the layout lives here.

   Per project: "place" is the short line under the card on the
   home page, "location" is the full line in the project table,
   "cover" (optional) picks which image goes on the card.

   Fields left out on purpose (because the source material did
   not give them) are simply absent. Add one if you know it.
   ============================================================ */

window.SITE = {
  name: "Ali Kamel Rageb Abdel Sayed",
  title: "BIM Technical Office Engineer",
  place: "Al Haram, Giza",
  years: "2019\u20132026",

  // The two lines of the positioning statement.
  lead: [
    "BIM Technical Office Engineer with two years of experience delivering design development and construction documentation (LOD 300) for education, residential, healthcare and hospitality projects in Egypt and the UAE.",
    "Works in Revit, Navisworks and AutoCAD, producing coordinated plans, sections, elevations and shop drawings from concept through construction."
  ],

  phone: "01116240329",
  email: "aliabuward71@gmail.com",
  linkedin: "https://www.linkedin.com/in/ali-kamel-rageb-118b35209/",
  linkedinLabel: "linkedin.com/in/ali-kamel-rageb-118b35209",

  education: [
    { years: "2019 \u2013 2024", course: "BSc Architecture, Department of Architecture, Faculty of Fine Arts, Helwan University", note: "Overall grade: good. Graduation project grade: excellent." },
    { years: "2025", course: "KAITECH Architectural Diploma (Round 12)", note: "" }
  ],

  software: [
    "Autodesk Revit", "Navisworks", "Dynamo", "Autodesk AutoCAD",
    "Autodesk 3ds Max", "Adobe Photoshop", "Lumion", "Enscape",
    "Corona Renderer", "Microsoft Office"
  ],

  projects: [
    {
      slug: "al-hosainia-hospital",
      place: "Sharqia, Egypt",
      title: "Al Hosainia Hospital",
      kicker: "Healthcare",
      location: "Al-Husseinia, Sharqia Governorate, Egypt",
      office: "Mentor Consulting Group (MCG), Cairo",
      role: "BIM Technical Office Engineer",
      type: "Healthcare",
      summary: [
        "Al-Husseinia Central Hospital is a hospital in Al-Husseinia Center, Sharqia Governorate, made up of several buildings: B01 main building, B02 dialysis building, B04 mosque, B05 electricity building, B06 chiller building and B07 ambulance building.",
        "The drawing packages I worked on cover the dialysis, electricity and chiller buildings, from floor plans through elevations and sections."
      ],
      produced: [
        "Design and drawing packages for the dialysis, electrical and chiller buildings",
        "Floor plans for each building",
        "Elevations and sections"
      ],
      images: [
        { src: "images/hospital-ground-floor.jpg", caption: "Dialysis building: floor plans" },
        { src: "images/hospital-first-second.jpg", caption: "Dialysis building: first and second floor plans" },
        { src: "images/hospital-elevations.jpg", caption: "Dialysis building: elevations and sections" },
        { src: "images/hospital-electricity.jpg", caption: "Electricity building: ground and roof plan" }
      ]
    },

    {
      slug: "jeddah-luggage-building",
      place: "Jeddah, Saudi Arabia",
      title: "Jeddah Luggage Building",
      kicker: "Logistics",
      location: "Jeddah, Saudi Arabia",
      role: "BIM technical office",
      type: "Baggage terminal redesign",
      summary: [
        "Redesign of the baggage terminal in Jeddah, Saudi Arabia. The terminal is part of the logistics chain at airports and ports, storing and moving baggage in an organised way, so the redesign works on the spaces, the movement of baggage, smart systems, safety and operational efficiency.",
        "The objectives set out for the project: speed up sorting, storage and retrieval; integrate RFID and AI baggage tracking; adopt modern inspection systems to cut errors; give passengers comfortable routes and modern waiting areas; and take on more baggage without delay."
      ],
      produced: [
        "Ground floor plan",
        "First floor plan",
        "3D views of the redesigned terminal and its exterior"
      ],
      images: [
        { src: "images/luggage-render.jpg", caption: "Front of the redesigned terminal" },
        { src: "images/luggage-aerial.jpg", caption: "Aerial 3D view" },
        { src: "images/luggage-first-floor.jpg", caption: "First floor plan" },
        { src: "images/luggage-axon.jpg", caption: "3D view of the building" }
      ]
    },

    {
      slug: "parking-jeddah",
      place: "Jeddah, Saudi Arabia",
      title: "Parking Jeddah",
      kicker: "Healthcare infrastructure",
      location: "Jeddah, Saudi Arabia",
      office: "Mentor Consulting Group (MCG), Cairo",
      role: "BIM Technical Office Engineer",
      type: "Hospital garage",
      summary: [
        "Hospital garage design in Jeddah, Saudi Arabia. A garage sits in the infrastructure of a medical facility and directly shapes traffic flow, ease of access and the efficiency of hospital operation, so the design is laid out around the needs of patients, visitors and staff while keeping to safety and security requirements."
      ],
      produced: [
        "General layout",
        "Hardscape plan",
        "Softscape plan",
        "Lighting plan",
        "Fence plan",
        "Shed details, type 1 and type 2",
        "Fence details",
        "Hardscape details"
      ],
      images: [
        { src: "images/parking-hardscape.jpg", caption: "Hardscape plan" },
        { src: "images/parking-softscape.jpg", caption: "Softscape plan" },
        { src: "images/parking-lighting.jpg", caption: "Lighting plan" },
        { src: "images/parking-shed-details.jpg", caption: "Shed details, type 2" }
      ]
    },

    {
      cover: "images/masria-front-gate-2.jpg",
      slug: "al-masria-club",
      place: "Maadi, Cairo",
      title: "Al Masria Club",
      kicker: "Shop drawings",
      location: "Maadi, Cairo, Egypt",
      office: "Mentor Consulting Group (MCG), Cairo",
      role: "BIM Technical Office Engineer",
      type: "Shop drawings",
      summary: [
        "The Egyptian Telecom Club in Maadi, Cairo. The work was the shop drawing set for both gates of the club, front and back."
      ],
      produced: [
        "Shop drawings for the front gate",
        "Shop drawings for the back gate",
        "Plans and elevations for each gate"
      ],
      images: [
        { src: "images/masria-front-gate-1.jpg", caption: "Front gate: plans" },
        { src: "images/masria-front-gate-2.jpg", caption: "Front gate: elevations" },
        { src: "images/masria-back-gate-1.jpg", caption: "Back gate: plans" },
        { src: "images/masria-back-gate-2.jpg", caption: "Back gate: elevations" }
      ]
    },

    {
      cover: "images/badwin-site-layout.jpg",
      slug: "badwin-house",
      place: "Bedouin Houses Project",
      title: "Badwin House",
      kicker: "Energy",
      office: "Mentor Consulting Group (MCG), Cairo",
      role: "BIM Technical Office Engineer",
      type: "Gas station",
      summary: [
        "A gas station in the Bedouin Houses Project, under construction. The wider project develops desert and remote communities and aims to raise the standard of living there by providing modern infrastructure, including a gas station that meets the energy needs of the population.",
        "The station gives residents a sustainable energy source for domestic and industrial use, supplies gas to shops and small projects such as bakeries and handicrafts, replaces dependence on gas cylinders with a fixed gas network, and supports basic services such as cooking, heating and hot water."
      ],
      produced: [
        "Plans, sections and elevations for the gas station building",
        "Shop drawings for the station"
      ],
      images: [
        { src: "images/badwin-station-plan.jpg", caption: "Gas station building: plan" },
        { src: "images/badwin-site-layout.jpg", caption: "Site layout" }
      ]
    },

    {
      cover: "images/villa-sections.jpg",
      slug: "kaitech-villa",
      place: "KAITECH",
      title: "KAITECH Villa Project",
      kicker: "BIM diploma",
      year: "2025",
      credits: "KAITECH, Architectural BIM Diploma (Round 12)",
      role: "Architectural BIM diploma deliverable",
      type: "Residential",
      summary: [
        "A villa project developed with BIM workflows, produced as the final deliverable of the Architectural BIM Diploma at KAITECH. The exercise was to carry a single building through a complete, coordinated documentation set in Revit, with the information held in the model rather than drawn twice."
      ],
      produced: [
        "Cover sheet with a 3D perspective and sheet index",
        "Floor plans for all floors, with internal and external dimensions, door, window and wall tags, room tags and spot elevations",
        "Elevations on all sides, with dimensions, tags for doors, windows and finishing materials, and spot elevations",
        "Building section with internal and external dimensions, door, window and room tags and spot elevations",
        "Door and window types sheet with legend components, plan and elevation views, and opening dimensions",
        "Schedules for doors, windows and walls",
        "General details sheet covering key architectural detailing"
      ],
      images: [
        { src: "images/villa-ground-floor.jpg", caption: "Ground floor plan" },
        { src: "images/villa-first-floor.jpg", caption: "First floor plan" },
        { src: "images/villa-elevations.jpg", caption: "Elevations" },
        { src: "images/villa-sections.jpg", caption: "Sections" }
      ]
    },

    {
      slug: "cultural-hub",
      place: "Helwan, Egypt",
      title: "Cultural Hub",
      kicker: "Community",
      location: "Helwan, Egypt",
      year: "2024",
      credits: "Faculty of Fine Arts, Helwan University",
      role: "Academic design project",
      type: "Community",
      summary: [
        "A cultural centre for Helwan. The concept sets out what a cultural centre does for the community around it: promoting culture and arts through programmes and events, education and awareness through workshops and training courses, social interaction through shared space, heritage preservation through exhibitions and events, and economic development by drawing visitors and investment to the area."
      ],
      produced: [
        "Master plan and key plan",
        "First and second floor plans",
        "Elevations and sections",
        "3D views of the building and its interiors"
      ],
      images: [
        { src: "images/hub-render.jpg", caption: "View of the cultural centre" },
        { src: "images/hub-master-plan.jpg", caption: "Master plan" },
        { src: "images/hub-plans.jpg", caption: "First floor plan" },
        { src: "images/hub-elevation.jpg", caption: "North elevation" }
      ]
    },

    {
      slug: "international-school",
      place: "New Cairo, Egypt",
      title: "International School",
      kicker: "Education",
      location: "New Cairo, Egypt",
      year: "2023",
      credits: "Faculty of Fine Arts, Helwan University",
      role: "Academic design project",
      type: "Education",
      summary: [
        "A sustainable international school in the Fifth Settlement, New Cairo. The irregular shape of the site set the main problem; the design answers it while holding on to the functional and environmental needs of the school.",
        "The design brings in natural elements, trees and green spaces for a healthy, comfortable environment; puts a bus stop in one corner of the site so boarding and disembarking are safer; opens courtyards in the middle of the complex for play and student activity; and works in clear geometric forms, light colours and facades with large windows for daylight."
      ],
      produced: [
        "Master plan",
        "First and second floor plans",
        "Main and back elevations",
        "Sections A-A and B-B"
      ],
      images: [
        { src: "images/school-master-plan.jpg", caption: "Master plan" },
        { src: "images/school-elevations.jpg", caption: "Main elevation" },
        { src: "images/school-sections.jpg", caption: "Sections A-A and B-B" }
      ]
    },

    {
      slug: "bnp-paribas-bank",
      place: "Faculty of Fine Arts",
      title: "BNP Paribas Bank",
      kicker: "Commercial",
      year: "2024",
      credits: "Faculty of Fine Arts, Helwan University",
      role: "Academic project, with group",
      type: "Commercial",
      grade: "A \u2014 90%",
      summary: [
        "A commercial bank building, developed with a group. BNP Paribas is a French multinational banking and financial services company headquartered in Paris, one of the largest banks in the world, with retail banking, corporate and institutional banking and investment solutions.",
        "The project ran to a full architectural drawing set, from a drawing list through plans, sections, elevations, ceilings, floorings and details."
      ],
      produced: [
        "Drawing list",
        "Ground, first, second and third floor plans",
        "Sections A-A and B-B",
        "South and east elevations",
        "Ceiling plans for the ground and first floor",
        "Flooring plans for the ground and first floor",
        "Internal elevations, toilet plan, wall sections, stair plan and stair section",
        "Exterior, ceiling, flooring and internal details"
      ],
      images: [
        { src: "images/bnp-ground-floor.jpg", caption: "Ground floor plan" },
        { src: "images/bnp-first-floor.jpg", caption: "First floor plan" },
        { src: "images/bnp-sections.jpg", caption: "Sections A-A and B-B" },
        { src: "images/bnp-east-elevation.jpg", caption: "East elevation" }
      ]
    },

    {
      cover: "images/tower-ground-floor.jpg",
      slug: "administrative-tower",
      place: "Faculty of Fine Arts",
      title: "Administrative Tower",
      kicker: "Commercial",
      year: "2023",
      credits: "Faculty of Fine Arts, Helwan University",
      role: "Academic project",
      type: "Commercial",
      grade: "B+ \u2014 80%",
      summary: [
        "A commercial tower project. The drawing set runs from two basement levels up through the ground and first floor, with elevations, sections, stair and opening details, and drainage plans for each level."
      ],
      produced: [
        "Second basement and first basement plans",
        "Ground floor and first floor plans",
        "West and east elevations",
        "Sections A-A and B-B",
        "Stair and opening details",
        "Drainage plans for the second basement, basement, ground floor and typical floor"
      ],
      images: [
        { src: "images/tower-basement.jpg", caption: "Second basement plan" },
        { src: "images/tower-ground-floor.jpg", caption: "Ground floor plan" },
        { src: "images/tower-elevation.jpg", caption: "West elevation" },
        { src: "images/tower-sections.jpg", caption: "Sections A-A and B-B" }
      ]
    }
  ]
};
