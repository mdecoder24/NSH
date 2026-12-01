import type { SectionContent } from "./types";

export const contact = {
  hero: {
    id: "contact",
    label: "Contact",
    title: "Let's Connect. Let's Create Opportunities Together.",
    intro: [
      "Every meaningful initiative starts with a conversation.",
      "Whether you are a school looking to introduce future-ready skills, a professional willing to mentor students, an organisation looking to collaborate, or an individual who wants to contribute to our mission, we would love to hear from you.",
      "At NovaSkillHub, we believe that building a stronger skill ecosystem requires collaboration between educators, students, professionals, businesses, institutions and communities.",
      "Let's work together to make skills, mentorship and opportunities accessible to everyone.",
    ],
    items: [],
    cards: [],
    outro: [],
    buttons: [],
  },
  connect: {
    id: "connect",
    label: "Connect With Us",
    title: "Connect With Us",
    intro: ["We welcome conversations from:"],
    items: [
      "Schools and Educational Institutions",
      "Colleges and Universities",
      "Government Schools and ITI Institutions",
      "Teachers and Educators",
      "Mentors and Industry Professionals",
      "Students and Graduates",
      "Entrepreneurs and Startup Founders",
      "Businesses and Corporate Organisations",
      "Investors and Strategic Partners",
      "NGOs and Social Impact Organisations",
      "Trainers, Freelancers and Skill Development Professionals",
      "Individuals interested in contributing to our mission",
    ],
    cards: [],
    outro: [],
    buttons: [],
  },
  partner: {
    id: "partner",
    label: "Partner With Us",
    title: "Partner With Us",
    intro: [],
    items: [],
    cards: [
      {
        title: "Schools & Educational Institutions",
        text: [
          "Collaborate with us to introduce practical, future-ready skill development, technology exposure, soft skills and mentorship programs for students.",
        ],
        items: [],
      },
      {
        title: "Mentors & Industry Professionals",
        text: [
          "Share your knowledge, guide learners, conduct masterclasses and help students understand real-world career opportunities.",
        ],
        items: [],
      },
      {
        title: "Colleges & Universities",
        text: [
          "Explore skill development initiatives, career guidance, industry interactions, workshops and student development programs.",
        ],
        items: [],
      },
      {
        title: "Businesses & Corporate Organisations",
        text: [
          "Connect with emerging talent, share industry requirements, offer project opportunities and explore meaningful collaborations.",
        ],
        items: [],
      },
      {
        title: "NGOs & Social Impact Organisations",
        text: [
          "Work together to improve access to education, technology, mentorship and skill development in underserved communities.",
        ],
        items: [],
      },
      {
        title: "Investors & Strategic Partners",
        text: [
          "Explore opportunities to support and contribute to the growth of an inclusive skill development and opportunity ecosystem.",
        ],
        items: [],
      },
      {
        title: "Community Members",
        text: [
          "Become part of SkillUp Circle, share your expertise, collaborate with others and contribute to creating opportunities.",
        ],
        items: [],
      },
    ],
    outro: [],
    buttons: [],
  },
  together: {
    id: "together",
    label: "How Can We Work Together?",
    title: "How Can We Work Together?",
    intro: ["Depending on your interests and requirements, we can explore:"],
    items: [
      "Institutional partnerships and MoUs",
      "School skill development programs",
      "Teacher training and educator upskilling",
      "Mentorship and career development initiatives",
      "Industry masterclasses and workshops",
      "Technology and infrastructure support",
      "Internship and project opportunities",
      "Skill-based services and collaborations",
      "Community initiatives and social impact programs",
    ],
    cards: [],
    outro: [],
    buttons: [],
  },
  touch: {
    id: "get-in-touch",
    label: "Get in Touch",
    title: "Get in Touch",
    intro: [
      "Have an idea, partnership proposal or opportunity to discuss?",
      "Reach out to our team. We will connect with you and explore how we can work together.",
    ],
    items: [],
    cards: [],
    outro: [],
    buttons: [],
  },
  form: {
    id: "enquiry",
    label: "Contact Form",
    title: "Let's Start a Conversation",
    intro: [
      "Please share a few details so our team can understand your requirements and get back to you.",
    ],
    items: [],
    cards: [],
    outro: [],
    buttons: [],
  },
  closing: {
    id: "closing",
    label: "",
    title: "Let's Build Something Meaningful Together.",
    intro: [
      "Talent is everywhere. Opportunities should be too.",
      "Let's connect, collaborate and create a future where everyone gets the opportunity to learn, contribute and grow.",
    ],
    items: [],
    cards: [],
    outro: [],
    buttons: [],
  },
} satisfies Record<string, SectionContent>;
