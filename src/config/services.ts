export interface ServiceDetail {
  id: string;
  title: string;
  /** Compact name for tabs and menus. */
  shortTitle: string;
  description: string;
  included: readonly string[];
  image: { src: string; alt: string };
}

/**
 * Programmes grounded in https://homefoundation.in/ (see docs/FOUNDATION_PROFILE.md).
 * Images are placeholders until authentic, permission-granted photos arrive.
 */
export const SERVICES: readonly ServiceDetail[] = [
  {
    id: "lifeplus",
    shortTitle: "Elderly care",
    title: "HOME Lifeplus — Elderly care",
    description:
      "Honouring the wisdom and dignity of senior citizens with programmes that keep them active, connected, and purposeful.",
    included: [
      "Healthy ageing & wellness workshops",
      "Memory enhancement activities",
      "Elder care & caregiver guidance",
      "Recreational gatherings, community clubs & home-based support",
    ],
    image: {
      src: "/images/service-elderly-care.jpg",
      alt: "Caregiver sharing a warm laugh with a senior over a photo album",
    },
  },
  {
    id: "young",
    shortTitle: "Children's support",
    title: "HOME Young — Children with diverse abilities",
    description:
      "Early, compassionate, and evidence-based support for children and young people who think, learn, and experience the world differently.",
    included: [
      "Individual counselling & psychotherapy",
      "Psychological assessment & behaviour support",
      "Parent guidance & early intervention",
      "Life skills, social skills & school readiness",
    ],
    image: {
      src: "/images/service-children-care.jpg",
      alt: "Educator gently guiding a smiling child with wooden blocks",
    },
  },
  {
    id: "wellbeing",
    shortTitle: "Health & wellbeing",
    title: "Health & wellbeing",
    description:
      "Counselling and mindfulness-based programmes that nurture emotional resilience for individuals and families.",
    included: [
      "Counselling & psychotherapy",
      "Mindfulness programmes & stress management",
      "Mental health awareness & psychoeducation",
      "Family education & emotional wellbeing",
    ],
    image: {
      src: "/images/service-wellbeing.jpg",
      alt: "Counsellor listening during a supportive one-on-one conversation",
    },
  },
  {
    id: "personal-growth",
    shortTitle: "Personal growth",
    title: "Personal growth",
    description:
      "Practical, confidence-building programmes that strengthen everyday life skills and independence.",
    included: [
      "Life skills & communication skills",
      "Emotional intelligence & decision making",
      "Self-advocacy & personal effectiveness",
      "Financial literacy & confidence building",
    ],
    image: {
      src: "/images/about-care-placeholder.jpg",
      alt: "Facilitator sitting with community members in a sunlit room",
    },
  },
  {
    id: "professional-development",
    shortTitle: "Professional skills",
    title: "Professional development",
    description:
      "Skill-focused training that prepares young adults and adaptive thinkers for meaningful work.",
    included: [
      "Digital literacy & AI tools",
      "CV preparation & interview readiness",
      "Presentation & professional communication skills",
      "Finishing school & employability programme",
    ],
    image: {
      src: "/images/hero-care-placeholder.jpg",
      alt: "Caregiver walking hand-in-hand with an elderly woman and a child",
    },
  },
  {
    id: "institutions",
    shortTitle: "Institutions",
    title: "Institutions & communities",
    description:
      "Partnering with schools, colleges, and organisations to build inclusive, healthy environments.",
    included: [
      "Student wellbeing & counselling",
      "Faculty development & inclusive education support",
      "Workplace wellbeing, DEI & accessibility consulting",
      "CSR programme support & community outreach",
    ],
    image: {
      src: "/images/why-choose-joyful.jpg",
      alt: "Smiling older woman and caregiver together in a sunlit garden",
    },
  },
];
