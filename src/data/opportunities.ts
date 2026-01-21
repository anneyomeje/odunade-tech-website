export type Opportunity = {
  id: string;
  title: string;
  location: string;
  type: string;
  level: string;
  category: "Technical" | "Non-Technical";
  skillLevel: "No Experience" | "Entry" | "Mid" | "Senior";
  summary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
};


export const opportunities: Opportunity[] = [
  {
    id: "frontend-engineer",
    title: "Frontend Engineer (React)",
    location: "Remote · Global",
    type: "Full-time",
    level: "Mid–Senior",
    category: "Technical",
    skillLevel: "Mid",
    summary: "Build scalable, high-performance user interfaces.",
    description:
      "You will work closely with designers and backend engineers to build modern, performant interfaces used by a global audience.",
    responsibilities: [
      "Develop and maintain React applications",
      "Collaborate with product and design teams",
      "Optimize applications for performance and accessibility"
    ],
    requirements: [
      "Strong knowledge of React and JavaScript",
      "Experience with modern frontend tooling",
      "Understanding of responsive design principles"
    ]
  },

  {
    id: "backend-engineer",
    title: "Backend Engineer (Node.js)",
    location: "Remote · Global",
    type: "Full-time",
    level: "Senior",
    category: "Technical",
    skillLevel: "Senior",
    summary: "Design secure APIs and backend systems.",
    description:
      "You will be responsible for building and maintaining backend services that power our financial and opportunity platforms.",
    responsibilities: [
      "Design and maintain APIs",
      "Ensure security and data integrity",
      "Optimize system performance"
    ],
    requirements: [
      "Strong experience with Node.js",
      "Database and API design knowledge",
      "Understanding of security best practices"
    ]
  },

  {
    id: "product-designer",
    title: "Product Designer (UI/UX)",
    location: "Remote · Global",
    type: "Contract",
    level: "Mid-level",
    category: "Technical",
    skillLevel: "Mid",
    summary: "Design intuitive and accessible digital experiences.",
    description:
      "You will translate complex problems into elegant solutions across web and mobile platforms.",
    responsibilities: [
      "Design user flows and interfaces",
      "Collaborate with engineers",
      "Maintain design consistency"
    ],
    requirements: [
      "Strong UI/UX portfolio",
      "Experience with Figma",
      "Understanding of user-centered design"
    ]
  },

  {
    id: "support-specialist",
    title: "Customer Support Specialist",
    location: "Remote · Global",
    type: "Full-time",
    level: "Entry–Mid",
    category: "Technical",
    skillLevel: "No Experience",
    summary: "Support users and ensure a seamless experience.",
    description:
      "You will be the first point of contact for users and help resolve issues efficiently.",
    responsibilities: [
      "Respond to user inquiries",
      "Troubleshoot account issues",
      "Escalate technical problems"
    ],
    requirements: [
      "Strong communication skills",
      "Customer support experience",
      "Comfortable working remotely"
    ]
  },
 
  {
    id: "online-survey-participant",
    title: "Online Survey Participant",
    location: "Remote · Global",
    type: "Contract",
    level: "Entry-level",
    category: "Non-Technical",
    skillLevel: "No Experience",
    summary: "Earn income by sharing your opinions through online surveys.",
    description:
      "As an Online Survey Participant, you will complete surveys for research and feedback purposes. These surveys help organizations understand user behavior, improve products, and make informed decisions. Tasks are flexible and can be completed from anywhere.",
    responsibilities: [
      "Complete online surveys honestly and accurately",
      "Follow survey instructions carefully",
      "Provide thoughtful and consistent responses"
    ],
    requirements: [
      "Basic literacy and comprehension skills",
      "Internet access via phone or computer",
      "Ability to follow simple instructions"
    ]
  },

  {
    id: "virtual-assistant",
    title: "Virtual Assistant",
    location: "Remote · Global",
    type: "Full-time / Contract",
    level: "Entry–Mid",
    category: "Non-Technical",
    skillLevel: "Entry",
    summary: "Provide administrative support to businesses and individuals remotely.",
    description:
      "Virtual Assistants help with daily administrative tasks such as email handling, scheduling, and basic data organization. This role is ideal for individuals who are organized, reliable, and comfortable communicating online.",
    responsibilities: [
      "Manage emails and respond to messages",
      "Schedule appointments and organize calendars",
      "Perform basic data entry and document handling"
    ],
    requirements: [
      "Good communication skills",
      "Basic computer and internet knowledge",
      "Ability to stay organized and meet deadlines"
    ]
  },

  {
    id: "content-moderator",
    title: "Content Moderator",
    location: "Remote · Global",
    type: "Full-time",
    level: "Entry-level",
     category: "Non-Technical",
    skillLevel: "Entry",
    summary: "Review and moderate online content to ensure platform safety.",
    description:
      "Content Moderators help maintain safe and respectful online environments by reviewing user-generated content. You will follow guidelines to identify inappropriate or harmful material and take appropriate action.",
    responsibilities: [
      "Review text, images, or videos submitted by users",
      "Flag or remove content that violates guidelines",
      "Follow moderation policies consistently"
    ],
    requirements: [
      "Ability to follow detailed guidelines",
      "Emotional resilience and attention to detail",
      "Reliable internet connection"
    ]
  },

  {
    id: "data-entry-clerk",
    title: "Data Entry Clerk",
    location: "Remote · Global",
    type: "Contract",
    level: "Entry-level",
    category: "Non-Technical",
    skillLevel: "Entry",
    summary: "Input, update, and maintain accurate digital records.",
    description:
      "Data Entry Clerks are responsible for entering and maintaining information in digital systems. This role requires accuracy and consistency, making it suitable for individuals seeking structured, task-based remote work.",
    responsibilities: [
      "Enter data into online systems accurately",
      "Update existing records as needed",
      "Verify information for correctness"
    ],
    requirements: [
      "Basic typing and computer skills",
      "Attention to detail",
      "Ability to work independently"
    ]
  }
];
