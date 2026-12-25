// REAL DATA COPY used when Firestore is unavailable, or on purpose with SAMPLE_DATA=1.
// Copied from Firestore on 24 Dec 2026 (read only), without the logo links and the GPA, which the site does not show.
import type { CompanyExperience, Education } from "@/lib/types";

export const sampleExperiences = [
  {
    "company": "PT Cllarion Ajimat Teknologi",
    "location": "Yogyakarta, Indonesia",
    "periodEnd": null,
    "periodStart": {
      "nanoseconds": 0,
      "seconds": 1709226000
    },
    "type": "Remote",
    "work": [
      {
        "description": "End-to-End Product Delivery – Full lifecycle dari konsep, UI/UX, hingga deployment aplikasi mobile (Flutter) & web (Next.js, Laravel).\n• Rapid Prototyping & Scaling – Arsitektur MVP production-ready dengan komponen modular untuk mempercepat go-to-market.\n• Performance Engineering – Optimasi aplikasi & infrastruktur untuk loading sub-second dan pengalaman pengguna yang scalable.\n• Technical Integration – API backend, autentikasi aman, dan CI/CD workflow.\n• Strategic Execution – Menerjemahkan kebutuhan bisnis menjadi roadmap teknis yang sesuai standar industri.",
        "highlights": [
          "Led client relationships, managed project requirements, and delivered tailored technology solutions.",
          "Directed team coordination, task delegation, and project execution.",
          "Oversaw end-to-end software development, from planning and architecture to deployment.",
          "Managed technical strategy, product development, and overall technology operations."
        ],
        "periodEnd": null,
        "periodStart": {
          "nanoseconds": 0,
          "seconds": 1709226000
        },
        "role": "Founder",
        "technologies": [
          "Flutter",
          "Laravel",
          "MySQL",
          "NextJS"
        ]
      }
    ]
  },
  {
    "company": "Diskominfotik",
    "location": "Bengkulu, Indonesia",
    "periodEnd": {
      "nanoseconds": 0,
      "seconds": 1767114000
    },
    "periodStart": {
      "nanoseconds": 0,
      "seconds": 1735664400
    },
    "type": "Hybrid",
    "work": [
      {
        "description": "Built and maintained iOS/Android apps with strong focus on performance and stability.\n• Designed UI/UX flows and implemented features end-to-end.\n• Integrated REST APIs, optimized memory/battery usage, and improved responsiveness.\n• Published and maintained apps on Play Store & App Store.",
        "highlights": [
          "Designed intuitive UI/UX to improve usability and user experience.",
          "Optimized app performance, memory, and battery consumption.",
          "Improved app reliability through API and network optimization.",
          "Built maintainable and scalable mobile application architectures."
        ],
        "periodEnd": {
          "nanoseconds": 0,
          "seconds": 1767114000
        },
        "periodStart": {
          "nanoseconds": 0,
          "seconds": 1735664400
        },
        "role": "Mobile Developer",
        "technologies": [
          "Flutter",
          "Figma"
        ]
      },
      {
        "description": "Built and maintained iOS/Android apps with strong focus on performance and stability.\n• Designed UI/UX flows and implemented features end-to-end.\n• Integrated REST APIs, optimized memory/battery usage, and improved responsiveness.\n• Published and maintained apps on Play Store & App Store.",
        "highlights": [
          "Developed integrated solutions covering mobile apps, backend, and admin panels.",
          "Optimized APIs, databases, and backend performance.",
          "Built intuitive CMS and admin panels to improve operational efficiency.",
          "Implemented secure authentication, access control, and system integrations."
        ],
        "periodEnd": {
          "nanoseconds": 0,
          "seconds": 1798650000
        },
        "periodStart": {
          "nanoseconds": 0,
          "seconds": 1767200400
        },
        "role": "Fullstack Mobile Developer",
        "technologies": [
          "Flutter",
          "Laravel",
          "MySQL",
          "NextJs"
        ]
      }
    ]
  },
  {
    "company": "Polda Bengkulu",
    "location": "Bengkulu, Indonesia",
    "periodEnd": {
      "nanoseconds": 0,
      "seconds": 1709139600
    },
    "periodStart": {
      "nanoseconds": 0,
      "seconds": 1677603600
    },
    "type": "Office",
    "work": [
      {
        "description": "Developed mobile app using Flutter and Laravel",
        "periodEnd": {
          "nanoseconds": 0,
          "seconds": 1709139600
        },
        "periodStart": {
          "nanoseconds": 0,
          "seconds": 1677603600
        },
        "role": "Fullstack Programmer",
        "technologies": [
          "Flutter",
          "Laravel"
        ]
      }
    ]
  }
] as unknown as CompanyExperience[];

export const sampleEducations = [
  {
    "activities": [
      "Teaching Assistant (3 Courses)",
      "Founder, Campus Community (TECHNIS)"
    ],
    "awards": [
      {
        "organizer": "UNISSULA National Event",
        "title": "1st UI/UX Design",
        "year": "2022"
      },
      {
        "organizer": "PROXOCORIS National Event",
        "title": "Best Innovation and Impact Mobile App",
        "year": "2024"
      }
    ],
    "degree": "Bachelor of Computer Science (S.Kom)",
    "description": "information systems study program",
    "institution": "Bengkulu University",
    "period": "Aug 2020 - Aug 2024",
    "type": "formal"
  },
  {
    "activities": [
      "Fullstack Flutter Firebase: Habitly App"
    ],
    "degree": "Android & Ios Developer",
    "institution": "harisenin.com",
    "period": "Dec 2025 - Apr 2026",
    "type": "course"
  },
  {
    "activities": [
      "FullStack Flutter Golang: Task Management",
      "\nFlutter Clean Architecture: Travel App Developer",
      "\nFullStack Laravel Flutter: E-Commerce and Chat Apps"
    ],
    "degree": "Online Course",
    "institution": "BuildWithAngga",
    "type": "course"
  },
  {
    "activities": [
      "FullStack Laravel Flutter: Attandance App",
      "Fullstack Laravel Flutter: Delivery Food App"
    ],
    "degree": "Live Online Course",
    "institution": "jagoflutter.com",
    "type": "course"
  }
] as unknown as Education[];
