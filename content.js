/* ============================================================
   content.js - the only file you need to edit.

   Everything on the site comes from this file: your details,
   the text of every project, and the list of images.

   To change a photo: replace the file in images/ and, if the
   file name changed, edit the "src" line for that image.
   To change a paragraph: edit the "summary" or "produced"
   lines. Nothing about the layout lives here.

   Every image has a "group". Images with the same group are
   shown together under that heading on the project page, in
   the order they appear here. The groups used are Plans,
   Elevations, Sections, Details and Renders.

   "cover" picks the image on the home page card and in the
   hero. "group" is the section a project sits under on the
   home page; "groupOrder" is the order of the section tabs.
   "featured" lists the four projects in the hero, by slug.

   Fields left out on purpose (because the source material did
   not give them) are simply absent. Add one if you know it.
   ============================================================ */

window.SITE = {
  "name": "Ali Kamel Rageb Abdel Sayed",
  "title": "BIM Technical Office Engineer",
  "description": "Portfolio of Ali Kamel Rageb Abdel Sayed, BIM Technical Office Engineer in Al Haram, Giza: hospital, baggage terminal, parking, shop drawing, gas station, villa and academic projects in Egypt and Saudi Arabia.",
  "place": "Al Haram, Giza",
  "years": "2019–2026",
  "lead": [
    "BIM Technical Office Engineer with two years of experience delivering design development and construction documentation (LOD 300) for education, residential, healthcare and hospitality projects in Egypt and the UAE.",
    "Works in Revit, Navisworks and AutoCAD, producing coordinated plans, sections, elevations and shop drawings from concept through construction."
  ],
  "phone": "01116240329",
  "email": "aliabuward71@gmail.com",
  "linkedin": "https://www.linkedin.com/in/ali-kamel-rageb-118b35209/",
  "linkedinLabel": "linkedin.com/in/ali-kamel-rageb-118b35209",
  "education": [
    {
      "years": "2019 – 2024",
      "course": "BSc Architecture, Department of Architecture, Faculty of Fine Arts, Helwan University",
      "note": "Overall grade: good. Graduation project grade: excellent."
    },
    {
      "years": "2025",
      "course": "KAITECH Architectural Diploma (Round 12)",
      "note": ""
    }
  ],
  "software": [
    "Autodesk Revit",
    "Navisworks",
    "Dynamo",
    "Autodesk AutoCAD",
    "Autodesk 3ds Max",
    "Adobe Photoshop",
    "Lumion",
    "Enscape",
    "Corona Renderer",
    "Microsoft Office"
  ],
  "projects": [
    {
      "slug": "al-hosainia-hospital",
      "title": "Al Hosainia Hospital",
      "kicker": "Healthcare",
      "description": "Drawing packages for the dialysis, electricity and chiller buildings of Al-Husseinia Central Hospital, Sharqia, Egypt.",
      "place": "Sharqia, Egypt",
      "location": "Al-Husseinia, Sharqia Governorate, Egypt",
      "office": "Mentor Consulting Group (MCG), Cairo",
      "role": "BIM Technical Office Engineer",
      "type": "Healthcare",
      "summary": [
        "Al-Husseinia Central Hospital is a hospital in Al-Husseinia Center, Sharqia Governorate, made up of several buildings: B01 main building, B02 dialysis building, B04 mosque, B05 electricity building, B06 chiller building and B07 ambulance building.",
        "The drawing packages I worked on cover the dialysis, electricity and chiller buildings, from floor plans through elevations and sections."
      ],
      "produced": [
        "Design and drawing packages for the dialysis, electrical and chiller buildings",
        "Floor plans for each building",
        "Elevations and sections"
      ],
      "cover": "images/hospital-elevations.jpg",
      "images": [
        {
          "src": "images/hospital-first-floor.jpg",
          "caption": "Dialysis building: first floor plan (dimension and furniture)",
          "group": "Plans"
        },
        {
          "src": "images/hospital-second-floor.jpg",
          "caption": "Dialysis building: second floor plan (dimension and furniture)",
          "group": "Plans"
        },
        {
          "src": "images/hospital-third-floor.jpg",
          "caption": "Dialysis building: third floor plan (dimension and furniture)",
          "group": "Plans"
        },
        {
          "src": "images/hospital-fourth-floor.jpg",
          "caption": "Dialysis building: fourth floor plan (dimension and furniture)",
          "group": "Plans"
        },
        {
          "src": "images/hospital-electricity.jpg",
          "caption": "Electricity building: ground floor plan and layout plan",
          "group": "Plans"
        },
        {
          "src": "images/hospital-chiller-plans.jpg",
          "caption": "Chiller building: ground and roof master plans",
          "group": "Plans"
        },
        {
          "src": "images/hospital-elevations.jpg",
          "caption": "Dialysis building: elevations 1-3",
          "group": "Elevations"
        },
        {
          "src": "images/hospital-electricity-elevation.jpg",
          "caption": "Electricity building: elevation and section",
          "group": "Elevations"
        },
        {
          "src": "images/hospital-chiller-elevations-1.jpg",
          "caption": "Chiller building: elevations, sheet 1",
          "group": "Elevations"
        },
        {
          "src": "images/hospital-chiller-elevations-2.jpg",
          "caption": "Chiller building: elevations, sheet 2",
          "group": "Elevations"
        },
        {
          "src": "images/hospital-sections.jpg",
          "caption": "Dialysis building: sections A-A and B-B",
          "group": "Sections"
        },
        {
          "src": "images/hospital-chiller-sections.jpg",
          "caption": "Chiller building: sections",
          "group": "Sections"
        },
        {
          "src": "images/hospital-chiller-section-a-a.jpg",
          "caption": "Chiller building: section A-A",
          "group": "Sections"
        }
      ],
      "group": "Healthcare",
      "hero": "images/hospital-elevations.jpg",
      "heroPos": "35% 50%"
    },
    {
      "slug": "amon-motel",
      "title": "Amon Motel",
      "kicker": "Hospitality",
      "description": "Hotel building and administrative building for a motel in Luxor, Egypt: floor plans, elevations and sections.",
      "place": "Luxor, Egypt",
      "location": "Luxor, Egypt",
      "office": "Mentor Consulting Group (MCG), Cairo",
      "role": "BIM Technical Office Engineer",
      "type": "Hotel and administrative building",
      "summary": [
        "A hotel in Luxor made up of two buildings: the hotel building and the administrative building.",
        "The design uses sandstone and wood with details drawn from ancient Egyptian architecture.",
        "The hotel building holds the rooms and suites, a restaurant, a rooftop pool, a spa and a gym. The administrative building holds the offices, the meeting and conference halls, and the service areas."
      ],
      "produced": [
        "Hotel building: ground, first, second and roof floor plans",
        "Administrative building: ground and first floor plans",
        "Elevations and sections for both buildings"
      ],
      "cover": "images/motel-render.jpg",
      "images": [
        {
          "src": "images/motel-render.jpg",
          "caption": "Hotel building: exterior views",
          "group": "Renders"
        },
        {
          "src": "images/motel-hotel-ground-floor.jpg",
          "caption": "Hotel building: ground floor plan",
          "group": "Plans"
        },
        {
          "src": "images/motel-hotel-first-floor.jpg",
          "caption": "Hotel building: first floor plan",
          "group": "Plans"
        },
        {
          "src": "images/motel-hotel-second-floor.jpg",
          "caption": "Hotel building: second floor plan",
          "group": "Plans"
        },
        {
          "src": "images/motel-hotel-roof.jpg",
          "caption": "Hotel building: roof floor plan",
          "group": "Plans"
        },
        {
          "src": "images/motel-admin-ground-floor.jpg",
          "caption": "Administrative building: ground floor plan",
          "group": "Plans"
        },
        {
          "src": "images/motel-admin-first-floor.jpg",
          "caption": "Administrative building: first floor plan",
          "group": "Plans"
        },
        {
          "src": "images/motel-hotel-north-elevation.jpg",
          "caption": "Hotel building: north elevation",
          "group": "Elevations"
        },
        {
          "src": "images/motel-hotel-south-elevation.jpg",
          "caption": "Hotel building: south elevation",
          "group": "Elevations"
        },
        {
          "src": "images/motel-admin-elevations.jpg",
          "caption": "Administrative building: elevations",
          "group": "Elevations"
        },
        {
          "src": "images/motel-hotel-sections.jpg",
          "caption": "Hotel building: sections A-A and B-B",
          "group": "Sections"
        },
        {
          "src": "images/motel-admin-sections.jpg",
          "caption": "Administrative building: sections",
          "group": "Sections"
        }
      ],
      "group": "Hospitality",
      "hero": "images/motel-render.jpg",
      "heroPos": "26% 50%"
    },
    {
      "slug": "government-house",
      "title": "Government House, Giza Zoo",
      "kicker": "Adaptive reuse",
      "description": "A study for reusing the spaces of the government house inside Giza Zoo: floor plans and elevations.",
      "place": "Giza Zoo, Giza",
      "location": "Giza Zoo, Giza, Egypt",
      "office": "Mentor Consulting Group (MCG), Cairo",
      "role": "BIM Technical Office Engineer",
      "type": "Adaptive reuse study",
      "summary": [
        "A study for reusing the spaces of the government house inside Giza Zoo.",
        "The proposal sets out four directions for the building: an environmental and education hub, a cultural and community space, eco-tourism and hospitality, and conservation offices."
      ],
      "produced": [
        "Ground floor plan",
        "First floor plan",
        "Elevations"
      ],
      "cover": "images/government-house-ground-floor.jpg",
      "images": [
        {
          "src": "images/government-house-ground-floor.jpg",
          "caption": "Ground floor plan",
          "group": "Plans"
        },
        {
          "src": "images/government-house-first-floor.jpg",
          "caption": "First floor plan",
          "group": "Plans"
        },
        {
          "src": "images/government-house-elevations.jpg",
          "caption": "Elevations one and two",
          "group": "Elevations"
        },
        {
          "src": "images/government-house-elevations-2.jpg",
          "caption": "Elevations three and four",
          "group": "Elevations"
        }
      ],
      "group": "Public",
      "hero": "images/government-house-ground-floor.jpg",
      "heroPos": "42% 50%"
    },
    {
      "slug": "bank-misr",
      "title": "Bank Misr",
      "kicker": "Banking",
      "description": "Third and fourth floor plans for a Bank Misr project, drawn at MCG, Cairo.",
      "office": "Mentor Consulting Group (MCG), Cairo",
      "role": "BIM Technical Office Engineer",
      "type": "Bank project",
      "summary": [
        "A Bank Misr project drawn at MCG, Cairo.",
        "The two sheets on this page are the third and fourth floor plans."
      ],
      "produced": [
        "Third floor plan",
        "Fourth floor plan"
      ],
      "cover": "images/bank-misr-third-floor.jpg",
      "images": [
        {
          "src": "images/bank-misr-third-floor.jpg",
          "caption": "Third floor plan",
          "group": "Plans"
        },
        {
          "src": "images/bank-misr-fourth-floor.jpg",
          "caption": "Fourth floor plan",
          "group": "Plans"
        }
      ],
      "group": "Commercial",
      "hero": "images/bank-misr-third-floor.jpg",
      "heroPos": "36% 50%"
    },
    {
      "slug": "jeddah-luggage-building",
      "title": "Jeddah Luggage Building",
      "kicker": "Logistics",
      "description": "Redesign of the baggage terminal in Jeddah, Saudi Arabia: ground and first floor plans and 3D views.",
      "place": "Jeddah, Saudi Arabia",
      "location": "Jeddah, Saudi Arabia",
      "role": "BIM technical office",
      "type": "Baggage terminal redesign",
      "summary": [
        "Redesign of the baggage terminal in Jeddah, Saudi Arabia. The terminal is part of the logistics chain at airports and ports, storing and moving baggage in an organised way, so the redesign works on the spaces, the movement of baggage, smart systems, safety and operational efficiency.",
        "The objectives set out for the project: speed up sorting, storage and retrieval; integrate RFID and AI baggage tracking; adopt modern inspection systems to cut errors; give passengers comfortable routes and modern waiting areas; and take on more baggage without delay."
      ],
      "produced": [
        "Ground floor plan",
        "First floor plan",
        "3D views of the redesigned terminal and its exterior"
      ],
      "cover": "images/luggage-render.jpg",
      "images": [
        {
          "src": "images/luggage-render.jpg",
          "caption": "Front of the building",
          "group": "Renders"
        },
        {
          "src": "images/luggage-render-2.jpg",
          "caption": "Front forecourt",
          "group": "Renders"
        },
        {
          "src": "images/luggage-aerial.jpg",
          "caption": "Aerial 3D view",
          "group": "Renders"
        },
        {
          "src": "images/luggage-axon.jpg",
          "caption": "3D view of the building",
          "group": "Renders"
        },
        {
          "src": "images/luggage-ground-floor.jpg",
          "caption": "Ground floor plan",
          "group": "Plans"
        },
        {
          "src": "images/luggage-first-floor.jpg",
          "caption": "First floor plan",
          "group": "Plans"
        }
      ],
      "group": "Infrastructure",
      "hero": "images/luggage-aerial.jpg",
      "heroPos": "50% 50%"
    },
    {
      "slug": "parking-jeddah",
      "title": "Parking Jeddah",
      "kicker": "Healthcare infrastructure",
      "description": "Hospital garage design in Jeddah, Saudi Arabia: general layout, hardscape, softscape, lighting, fence and shed details.",
      "place": "Jeddah, Saudi Arabia",
      "location": "Jeddah, Saudi Arabia",
      "office": "Mentor Consulting Group (MCG), Cairo",
      "role": "BIM Technical Office Engineer",
      "type": "Hospital garage",
      "summary": [
        "Hospital garage design in Jeddah, Saudi Arabia. A garage sits in the infrastructure of a medical facility and directly shapes traffic flow, ease of access and the efficiency of hospital operation, so the design is laid out around the needs of patients, visitors and staff while keeping to safety and security requirements."
      ],
      "produced": [
        "General layout",
        "Hardscape plan",
        "Softscape plan",
        "Lighting plan",
        "Fence plan",
        "Shed details, two sheets",
        "Fence details",
        "Kerb and sidewalk details"
      ],
      "cover": "images/parking-general-layout.jpg",
      "images": [
        {
          "src": "images/parking-general-layout.jpg",
          "caption": "General layout",
          "group": "Plans"
        },
        {
          "src": "images/parking-hardscape.jpg",
          "caption": "Hardscape plan",
          "group": "Plans"
        },
        {
          "src": "images/parking-softscape.jpg",
          "caption": "Softscape plan",
          "group": "Plans"
        },
        {
          "src": "images/parking-lighting.jpg",
          "caption": "Lighting plan",
          "group": "Plans"
        },
        {
          "src": "images/parking-fence-plan.jpg",
          "caption": "Fence plan",
          "group": "Plans"
        },
        {
          "src": "images/parking-shed-details-1.jpg",
          "caption": "Shed details, sheet 1",
          "group": "Details"
        },
        {
          "src": "images/parking-shed-details-2.jpg",
          "caption": "Shed details, sheet 2",
          "group": "Details"
        },
        {
          "src": "images/parking-fence-details.jpg",
          "caption": "Fence details",
          "group": "Details"
        },
        {
          "src": "images/parking-hardscape-details.jpg",
          "caption": "Kerb and sidewalk details",
          "group": "Details"
        }
      ],
      "group": "Infrastructure",
      "hero": "images/parking-general-layout.jpg",
      "heroPos": "42% 50%"
    },
    {
      "slug": "al-masria-club",
      "title": "Al Masria Club",
      "kicker": "Shop drawings",
      "description": "Shop drawings for the main and back gates of the Egyptian Telecom Club in Maadi, Cairo.",
      "place": "Maadi, Cairo",
      "location": "Maadi, Cairo, Egypt",
      "office": "Mentor Consulting Group (MCG), Cairo",
      "role": "BIM Technical Office Engineer",
      "type": "Shop drawings",
      "cover": "images/masria-main-gate-2.jpg",
      "summary": [
        "The Egyptian Telecom Club in Maadi, Cairo. The work was the shop drawing set for both gates of the club, the main gate and the back gate."
      ],
      "produced": [
        "Shop drawings for the main gate",
        "Shop drawings for the back gate",
        "Plans and elevations for each gate"
      ],
      "images": [
        {
          "src": "images/masria-main-gate-1.jpg",
          "caption": "Main gate: plans",
          "group": "Plans"
        },
        {
          "src": "images/masria-back-gate-1.jpg",
          "caption": "Back gate: plans",
          "group": "Plans"
        },
        {
          "src": "images/masria-main-gate-2.jpg",
          "caption": "Main gate: elevations",
          "group": "Elevations"
        },
        {
          "src": "images/masria-back-gate-2.jpg",
          "caption": "Back gate: elevations",
          "group": "Elevations"
        }
      ],
      "group": "Infrastructure",
      "hero": "images/masria-main-gate-2.jpg",
      "heroPos": "34% 50%"
    },
    {
      "slug": "badwin-house",
      "title": "Badwin House",
      "kicker": "Energy",
      "description": "Plans, sections, elevations and shop drawings for a gas station in the Bedouin Houses Project.",
      "place": "Bedouin Houses Project",
      "office": "Mentor Consulting Group (MCG), Cairo",
      "role": "BIM Technical Office Engineer",
      "type": "Gas station",
      "cover": "images/badwin-station-plan.jpg",
      "summary": [
        "A gas station in the Bedouin Houses Project, under construction. The wider project develops desert and remote communities and aims to raise the standard of living there by providing modern infrastructure, including a gas station that meets the energy needs of the population.",
        "The station gives residents a sustainable energy source for domestic and industrial use, supplies gas to shops and small projects such as bakeries and handicrafts, replaces dependence on gas cylinders with a fixed gas network, and supports basic services such as cooking, heating and hot water."
      ],
      "produced": [
        "Plans, sections and elevations for the gas station building",
        "Shop drawings for the station"
      ],
      "images": [
        {
          "src": "images/badwin-station-plan.jpg",
          "caption": "Gas station: ground floor plan",
          "group": "Plans"
        }
      ],
      "group": "Infrastructure",
      "hero": "images/badwin-station-plan.jpg",
      "heroPos": "36% 50%"
    },
    {
      "slug": "kaitech-villa",
      "title": "KAITECH Villa Project",
      "kicker": "BIM diploma",
      "description": "A villa documented end to end in Revit as the Architectural BIM Diploma deliverable at KAITECH, 2025.",
      "place": "KAITECH",
      "role": "Architectural BIM diploma deliverable",
      "type": "Residential",
      "credits": "KAITECH, Architectural BIM Diploma (Round 12)",
      "cover": "images/villa-render.jpg",
      "summary": [
        "A villa project developed with BIM workflows, produced as the final deliverable of the Architectural BIM Diploma at KAITECH. The exercise was to carry a single building through a complete, coordinated documentation set in Revit, with the information held in the model rather than drawn twice."
      ],
      "produced": [
        "Cover sheet with a 3D view",
        "Ground, first and roof floor plans",
        "Elevations and sections",
        "General details sheet and a section box",
        "Door, window and ceiling schedules",
        "Ceiling plans for the ground and first floor"
      ],
      "year": "2025",
      "images": [
        {
          "src": "images/villa-ground-floor.jpg",
          "caption": "Ground floor plan",
          "group": "Plans"
        },
        {
          "src": "images/villa-first-floor.jpg",
          "caption": "First floor plan",
          "group": "Plans"
        },
        {
          "src": "images/villa-roof.jpg",
          "caption": "Roof floor plan",
          "group": "Plans"
        },
        {
          "src": "images/villa-elevations.jpg",
          "caption": "Elevations, sheet 1",
          "group": "Elevations"
        },
        {
          "src": "images/villa-elevations-2.jpg",
          "caption": "Elevations, sheet 2",
          "group": "Elevations"
        },
        {
          "src": "images/villa-sections.jpg",
          "caption": "Sections",
          "group": "Sections"
        },
        {
          "src": "images/villa-general-details-1.jpg",
          "caption": "General details",
          "group": "Details"
        },
        {
          "src": "images/villa-section-box.jpg",
          "caption": "Section box",
          "group": "Details"
        },
        {
          "src": "images/villa-door-schedule.jpg",
          "caption": "Door schedule",
          "group": "Details"
        },
        {
          "src": "images/villa-window-schedule.jpg",
          "caption": "Window schedule",
          "group": "Details"
        },
        {
          "src": "images/villa-ceiling-schedule.jpg",
          "caption": "Ceiling schedule",
          "group": "Details"
        },
        {
          "src": "images/villa-ceiling-ground.jpg",
          "caption": "Ground floor ceiling plan",
          "group": "Details"
        },
        {
          "src": "images/villa-ceiling-first.jpg",
          "caption": "First floor ceiling plan",
          "group": "Details"
        },
        {
          "src": "images/villa-render.jpg",
          "caption": "Cover sheet: aerial view",
          "group": "Renders"
        },
        {
          "src": "images/villa-render-2.jpg",
          "caption": "Cover sheet: exterior views",
          "group": "Renders"
        }
      ],
      "group": "Residential",
      "hero": "images/villa-render.jpg",
      "heroPos": "36% 72%"
    },
    {
      "slug": "cultural-hub",
      "title": "Cultural Hub",
      "kicker": "Community",
      "description": "A cultural centre for Helwan: master plan, floor plans, elevations and sections. Faculty of Fine Arts, 2024.",
      "place": "Helwan, Egypt",
      "location": "Helwan, Egypt",
      "role": "Academic design project",
      "type": "Community",
      "credits": "Faculty of Fine Arts, Helwan University",
      "summary": [
        "A cultural centre for Helwan. The concept sets out what a cultural centre does for the community around it: promoting culture and arts through programmes and events, education and awareness through workshops and training courses, social interaction through shared space, heritage preservation through exhibitions and events, and economic development by drawing visitors and investment to the area."
      ],
      "produced": [
        "Master plan and key plan",
        "First and second floor plans",
        "Elevations and sections",
        "3D views of the building and its interiors"
      ],
      "year": "2024",
      "cover": "images/hub-render.jpg",
      "images": [
        {
          "src": "images/hub-master-plan.jpg",
          "caption": "Master plan",
          "group": "Plans"
        },
        {
          "src": "images/hub-plans.jpg",
          "caption": "First floor plan",
          "group": "Plans"
        },
        {
          "src": "images/hub-second-floor.jpg",
          "caption": "Second floor plan",
          "group": "Plans"
        },
        {
          "src": "images/hub-elevation.jpg",
          "caption": "Nile elevation",
          "group": "Elevations"
        },
        {
          "src": "images/hub-sections.jpg",
          "caption": "Sections",
          "group": "Sections"
        },
        {
          "src": "images/hub-render.jpg",
          "caption": "Aerial view of the cultural centre",
          "group": "Renders"
        },
        {
          "src": "images/hub-render-2.jpg",
          "caption": "Main entrance",
          "group": "Renders"
        },
        {
          "src": "images/hub-render-3.jpg",
          "caption": "Street view",
          "group": "Renders"
        },
        {
          "src": "images/hub-render-4.jpg",
          "caption": "Interior, auditorium",
          "group": "Renders"
        },
        {
          "src": "images/hub-render-5.jpg",
          "caption": "Interior view",
          "group": "Renders"
        }
      ],
      "group": "Public",
      "hero": "images/hub-render.jpg",
      "heroPos": "50% 50%"
    },
    {
      "slug": "international-school",
      "title": "International School",
      "kicker": "Education",
      "description": "A sustainable international school in the New Cairo Fifth Settlement. Faculty of Fine Arts, 2023.",
      "place": "New Cairo, Egypt",
      "location": "New Cairo, Egypt",
      "role": "Academic design project",
      "type": "Education",
      "credits": "Faculty of Fine Arts, Helwan University",
      "summary": [
        "A sustainable international school in the Fifth Settlement, New Cairo. The irregular shape of the site set the main problem; the design answers it while holding on to the functional and environmental needs of the school.",
        "The design brings in natural elements, trees and green spaces for a healthy, comfortable environment; puts a bus stop in one corner of the site so boarding and disembarking are safer; opens courtyards in the middle of the complex for play and student activity; and works in clear geometric forms, light colours and facades with large windows for daylight."
      ],
      "produced": [
        "Master plan",
        "First and second floor plans",
        "Main and back elevations",
        "Sections A-A and B-B"
      ],
      "year": "2023",
      "cover": "images/school-render.jpg",
      "images": [
        {
          "src": "images/school-master-plan.jpg",
          "caption": "Master plan",
          "group": "Plans"
        },
        {
          "src": "images/school-second-floor.jpg",
          "caption": "Second floor plan",
          "group": "Plans"
        },
        {
          "src": "images/school-first-floor.jpg",
          "caption": "First floor plan",
          "group": "Plans"
        },
        {
          "src": "images/school-elevations.jpg",
          "caption": "Main elevation",
          "group": "Elevations"
        },
        {
          "src": "images/school-back-elevation.jpg",
          "caption": "Back elevation",
          "group": "Elevations"
        },
        {
          "src": "images/school-sections.jpg",
          "caption": "Section A-A",
          "group": "Sections"
        },
        {
          "src": "images/school-section-b-b.jpg",
          "caption": "Section B-B",
          "group": "Sections"
        },
        {
          "src": "images/school-render.jpg",
          "caption": "Aerial view",
          "group": "Renders"
        },
        {
          "src": "images/school-render-2.jpg",
          "caption": "Main entrance",
          "group": "Renders"
        }
      ],
      "group": "Education",
      "hero": "images/school-render.jpg",
      "heroPos": "50% 50%"
    },
    {
      "slug": "bnp-paribas-bank",
      "title": "BNP Paribas Bank",
      "kicker": "Commercial",
      "description": "A commercial bank building developed with a group: full architectural drawing set. Faculty of Fine Arts, 2024.",
      "place": "Faculty of Fine Arts",
      "role": "Academic project, with group",
      "type": "Commercial",
      "grade": "A — 90%",
      "credits": "Faculty of Fine Arts, Helwan University",
      "summary": [
        "A commercial bank building, developed with a group. BNP Paribas is a French multinational banking and financial services company headquartered in Paris, one of the largest banks in the world, with retail banking, corporate and institutional banking and investment solutions.",
        "The project ran to a full architectural drawing set, from a drawing list through plans, sections, elevations, ceilings, floorings and details."
      ],
      "produced": [
        "Drawing list",
        "Ground, first, second and roof floor plans",
        "Sections A-A and B-B",
        "South and east elevations",
        "Ceiling plans for the ground and first floor",
        "Flooring plans for the ground and first floor",
        "Internal elevations for the teller, the manager room and the toilets, toilet plan, wall sections, stair plan and stair section",
        "Exterior, ceiling, flooring and internal details"
      ],
      "year": "2024",
      "cover": "images/bnp-render.jpg",
      "images": [
        {
          "src": "images/bnp-render.jpg",
          "caption": "Exterior view",
          "group": "Renders"
        },
        {
          "src": "images/bnp-ground-floor.jpg",
          "caption": "Ground floor plan",
          "group": "Plans"
        },
        {
          "src": "images/bnp-first-floor.jpg",
          "caption": "First floor plan",
          "group": "Plans"
        },
        {
          "src": "images/bnp-second-floor.jpg",
          "caption": "Second floor plan",
          "group": "Plans"
        },
        {
          "src": "images/bnp-roof-floor.jpg",
          "caption": "Roof floor plan",
          "group": "Plans"
        },
        {
          "src": "images/bnp-ceiling-ground.jpg",
          "caption": "Ceiling plan, ground floor",
          "group": "Plans"
        },
        {
          "src": "images/bnp-ceiling-first.jpg",
          "caption": "Ceiling plan, first floor",
          "group": "Plans"
        },
        {
          "src": "images/bnp-flooring-ground.jpg",
          "caption": "Flooring plan, ground floor",
          "group": "Plans"
        },
        {
          "src": "images/bnp-flooring-first.jpg",
          "caption": "Flooring plan, first floor",
          "group": "Plans"
        },
        {
          "src": "images/bnp-south-elevation.jpg",
          "caption": "South elevation",
          "group": "Elevations"
        },
        {
          "src": "images/bnp-east-elevation.jpg",
          "caption": "East elevation",
          "group": "Elevations"
        },
        {
          "src": "images/bnp-sections.jpg",
          "caption": "Section A-A",
          "group": "Sections"
        },
        {
          "src": "images/bnp-section-b-b.jpg",
          "caption": "Section B-B",
          "group": "Sections"
        },
        {
          "src": "images/bnp-teller-north-elevation.jpg",
          "caption": "Teller north elevation",
          "group": "Details"
        },
        {
          "src": "images/bnp-teller-east-elevation.jpg",
          "caption": "Teller east elevation",
          "group": "Details"
        },
        {
          "src": "images/bnp-manager-room-east-elevation.jpg",
          "caption": "Manager room east elevation",
          "group": "Details"
        },
        {
          "src": "images/bnp-manager-room-west-elevation.jpg",
          "caption": "Manager room west elevation",
          "group": "Details"
        },
        {
          "src": "images/bnp-female-toilets-elevations.jpg",
          "caption": "Internal elevations, female toilets",
          "group": "Details"
        },
        {
          "src": "images/bnp-male-toilets-elevations.jpg",
          "caption": "Internal elevations, male toilets",
          "group": "Details"
        },
        {
          "src": "images/bnp-toilet-cabinets-elevations.jpg",
          "caption": "Internal elevations, toilet cabinets",
          "group": "Details"
        },
        {
          "src": "images/bnp-toilets-plan.jpg",
          "caption": "Toilets plan, detail",
          "group": "Details"
        },
        {
          "src": "images/bnp-wall-section-1.jpg",
          "caption": "Wall section, sheet 1",
          "group": "Details"
        },
        {
          "src": "images/bnp-wall-section-2.jpg",
          "caption": "Wall section, sheet 2",
          "group": "Details"
        },
        {
          "src": "images/bnp-stair-plan.jpg",
          "caption": "Stair plan, detail",
          "group": "Details"
        },
        {
          "src": "images/bnp-stair-section.jpg",
          "caption": "Stair section, detail",
          "group": "Details"
        },
        {
          "src": "images/bnp-exterior-details.jpg",
          "caption": "Exterior details",
          "group": "Details"
        },
        {
          "src": "images/bnp-ceiling-details.jpg",
          "caption": "Ceiling details",
          "group": "Details"
        },
        {
          "src": "images/bnp-flooring-details.jpg",
          "caption": "Flooring details",
          "group": "Details"
        },
        {
          "src": "images/bnp-internal-details.jpg",
          "caption": "Internal details",
          "group": "Details"
        },
        {
          "src": "images/bnp-drawing-list.jpg",
          "caption": "Drawing list",
          "group": "Details"
        },
        {
          "src": "images/bnp-door-schedule.jpg",
          "caption": "Door schedule",
          "group": "Details"
        }
      ],
      "group": "Commercial",
      "hero": "images/bnp-render.jpg",
      "heroPos": "50% 50%"
    },
    {
      "slug": "administrative-tower",
      "title": "Administrative Tower",
      "kicker": "Commercial",
      "description": "A commercial tower from two basement levels to the first floor, with elevations, sections and drainage plans.",
      "place": "Faculty of Fine Arts",
      "role": "Academic project",
      "type": "Commercial",
      "grade": "B+ — 80%",
      "credits": "Faculty of Fine Arts, Helwan University",
      "cover": "images/tower-elevation.jpg",
      "summary": [
        "A commercial tower project. The drawing set runs from two basement levels up through the ground and first floor, with elevations, sections, stair and opening details, and drainage plans for each level."
      ],
      "produced": [
        "Second basement and first basement plans",
        "Ground floor and first floor plans",
        "West and east elevations",
        "Sections A-A and B-B",
        "Stair and opening details",
        "Drainage plans for the second basement, basement, ground floor and typical floor"
      ],
      "year": "2023",
      "images": [
        {
          "src": "images/tower-cover.jpg",
          "caption": "Cover sheet",
          "group": "Details"
        },
        {
          "src": "images/tower-basement.jpg",
          "caption": "Second basement plan",
          "group": "Plans"
        },
        {
          "src": "images/tower-basement-1.jpg",
          "caption": "First basement plan",
          "group": "Plans"
        },
        {
          "src": "images/tower-ground-floor.jpg",
          "caption": "Ground floor plan",
          "group": "Plans"
        },
        {
          "src": "images/tower-first-floor.jpg",
          "caption": "First floor plan",
          "group": "Plans"
        },
        {
          "src": "images/tower-elevation.jpg",
          "caption": "West elevation",
          "group": "Elevations"
        },
        {
          "src": "images/tower-east-elevation.jpg",
          "caption": "East elevation",
          "group": "Elevations"
        },
        {
          "src": "images/tower-sections.jpg",
          "caption": "Section A-A",
          "group": "Sections"
        },
        {
          "src": "images/tower-section-b-b.jpg",
          "caption": "Section B-B",
          "group": "Sections"
        },
        {
          "src": "images/tower-opening.jpg",
          "caption": "Openings",
          "group": "Details"
        },
        {
          "src": "images/tower-stair.jpg",
          "caption": "Stair plans",
          "group": "Details"
        },
        {
          "src": "images/tower-drainage-basement-2.jpg",
          "caption": "Drainage, second basement",
          "group": "Details"
        },
        {
          "src": "images/tower-drainage-basement-1.jpg",
          "caption": "Drainage, first basement",
          "group": "Details"
        },
        {
          "src": "images/tower-drainage-ground.jpg",
          "caption": "Drainage, ground floor",
          "group": "Details"
        },
        {
          "src": "images/tower-drainage-typical.jpg",
          "caption": "Drainage, typical floor",
          "group": "Details"
        }
      ],
      "group": "Commercial",
      "hero": "images/tower-elevation.jpg",
      "heroPos": "36% 50%"
    }
  ],
  "groupOrder": [
    "Healthcare",
    "Hospitality",
    "Commercial",
    "Residential",
    "Education",
    "Infrastructure",
    "Public"
  ],
  "featured": [
    "cultural-hub",
    "international-school",
    "jeddah-luggage-building",
    "bnp-paribas-bank"
  ],
  "cv": "ali-kamel-cv.pdf"
};
