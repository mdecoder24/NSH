import type { SectionContent } from "./types";

// The supplied blueprint stops mid-sentence in section 5 ("…creating opportunities for talent beyond major").
// That unfinished sentence is left out until the client sends the rest.
export const skillEconomy = {
  hero: {
    id: "skill-economy",
    label: "Skill Economy",
    title:
      "Turn Your Skills Into Opportunities. Turn Your Knowledge Into Income.",
    intro: [
      "Everyone has a skill. Everyone has something valuable to offer.",
      "At NovaSkillHub, we believe that skills should not remain limited to certificates, degrees or personal knowledge. They should create real opportunities to earn, grow and build a career.",
      "Skill Economy is an opportunity-driven ecosystem where members of our community can showcase their skills, offer services, work on projects, collaborate with others and earn through what they know and do.",
      "Whether you are a student, freelancer, developer, teacher, CA, lawyer, designer, video editor, business owner, mentor or industry professional, your skills can create value for someone else.",
      "Our goal is to connect talent with people, projects, businesses and opportunities — including talent from rural, Tier 2 and Tier 3 communities.",
    ],
    items: [],
    cards: [],
    outro: [],
    buttons: [],
  },
  how: {
    id: "how-it-works",
    label: "How Skill Economy Works",
    title: "How Skill Economy Works",
    intro: [
      "Skill Economy connects people who have skills with people who need those skills.",
      "A member can:",
    ],
    items: [
      "Showcase their skills, knowledge and professional experience.",
      "Offer professional services to individuals and businesses.",
      "Find freelance assignments and paid projects.",
      "Collaborate with other community members.",
      "Provide training, mentoring and consultation.",
      "Discover internships, employment opportunities and project-based work.",
      "Build a portfolio and grow their professional reputation.",
    ],
    cards: [],
    outro: [
      "The idea is simple: Learn a skill. Build your ability. Showcase your talent. Find opportunities. Earn through your skills.",
    ],
    buttons: [],
  },
  opportunities: {
    id: "opportunities",
    label: "Opportunities for Every Community Member",
    title: "Opportunities for Every Community Member",
    intro: [
      "Skill Economy is not limited to one profession. Every member can contribute something valuable.",
    ],
    items: [],
    cards: [
      {
        title: "Students",
        text: [],
        items: [
          "Find internships and project opportunities.",
          "Work on real-world assignments.",
          "Showcase academic and practical projects.",
          "Offer suitable beginner-level services.",
          "Build portfolios and gain experience.",
        ],
      },
      {
        title: "Developers & Technology Professionals",
        text: [],
        items: [
          "Software and website development.",
          "App development and technical support.",
          "AI, automation and data-related projects.",
          "Programming and technical consulting.",
        ],
      },
      {
        title: "Teachers, Trainers & Mentors",
        text: [],
        items: [
          "Offer online and offline training.",
          "Conduct workshops and masterclasses.",
          "Provide academic and career guidance.",
          "Create learning content and training programs.",
        ],
      },
      {
        title: "CAs, Finance Professionals & Business Consultants",
        text: [],
        items: [
          "Accounting and financial services.",
          "Business planning and consulting.",
          "Financial literacy sessions.",
          "Taxation and compliance services, within professional qualifications and applicable regulations.",
        ],
      },
      {
        title: "Lawyers & Legal Professionals",
        text: [],
        items: [
          "Legal awareness sessions.",
          "Eligible legal consultation and professional services.",
          "Documentation and legal guidance within applicable professional rules.",
        ],
      },
      {
        title: "Designers, Creators & Media Professionals",
        text: [],
        items: [
          "Graphic design and branding.",
          "Video editing and content creation.",
          "Photography and media production.",
          "Social media management and digital marketing.",
        ],
      },
      {
        title: "Entrepreneurs & Business Owners",
        text: [],
        items: [
          "Discover skilled people for business requirements.",
          "Find collaborators and service providers.",
          "Share business opportunities.",
          "Build partnerships and work on joint projects.",
        ],
      },
      {
        title: "Other Professionals & Skilled Individuals",
        text: [],
        items: [
          "Public speaking and communication training.",
          "Event management and coordination.",
          "Research and documentation.",
          "Community projects and social initiatives.",
          "Other professional and creative services.",
        ],
      },
    ],
    outro: [],
    buttons: [],
  },
  earn: {
    id: "ways-to-earn",
    label: "Ways to Earn Through Skill Economy",
    title: "Ways to Earn Through Skill Economy",
    intro: [
      "Members can explore different ways to generate income based on their skills and experience.",
    ],
    items: [],
    cards: [
      {
        title: "Freelance Services",
        text: ["Offer your expertise and complete assignments for clients."],
        items: [],
      },
      {
        title: "Project-Based Work",
        text: ["Work individually or with a team on real-world projects."],
        items: [],
      },
      {
        title: "Training & Mentorship",
        text: [
          "Earn by teaching, training and sharing professional knowledge.",
        ],
        items: [],
      },
      {
        title: "Consulting & Professional Services",
        text: [
          "Help individuals, startups and businesses solve specific problems.",
        ],
        items: [],
      },
      {
        title: "Creative & Digital Services",
        text: [
          "Deliver design, editing, marketing, content and technology services.",
        ],
        items: [],
      },
      {
        title: "Business Collaborations",
        text: [
          "Partner with other members to develop products, services and business ideas.",
        ],
        items: [],
      },
      {
        title: "Internships & Employment Pathways",
        text: [
          "Discover relevant opportunities to gain experience and progress towards a career.",
        ],
        items: [],
      },
    ],
    outro: [],
    buttons: [],
  },
  business: {
    id: "business",
    label: "Opportunities for Businesses & Organisations",
    title: "Opportunities for Businesses & Organisations",
    intro: [
      "Businesses often need talented people, but finding the right person for a specific requirement can be challenging.",
      "Skill Economy aims to connect businesses, startups, institutions and organisations with skilled community members.",
      "Organisations can:",
    ],
    items: [
      "Post project requirements and service needs.",
      "Discover talent across different professions.",
      "Find freelancers and project collaborators.",
      "Connect with trainers and consultants.",
      "Share internship and employment opportunities.",
      "Build long-term professional partnerships.",
    ],
    cards: [],
    outro: [],
    buttons: [],
  },
  rural: {
    id: "rural-talent",
    label: "From Rural Talent to Real Opportunities",
    title: "From Rural Talent to Real Opportunities",
    intro: [
      "Talent is not limited to cities.",
      "A student from a rural school, a graduate from a Tier 3 town, a talented video editor, a self-taught developer or an experienced teacher can all have valuable skills.",
      "But many people lack access to professional networks, clients, industry exposure and platforms to showcase their abilities.",
    ],
    items: [],
    cards: [],
    outro: [],
    buttons: [],
  },
} satisfies Record<string, SectionContent>;
