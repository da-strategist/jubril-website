// The five phases, shared by the homepage strip and the About page.
// `image` is optional: phases without a photo yet show an icon tile instead.

export type Phase = {
  id: string;
  number: string;
  years: string;
  label: string;
  line: string;
  icon: "records" | "software" | "network" | "chart" | "build";
  image?: { src: string; alt: string };
};

export const phases: Phase[] = [
  {
    id: "foundations",
    number: "01",
    years: "2010–2015",
    label: "Foundations",
    line: "Health information management in teaching hospitals",
    icon: "records",
  },
  {
    id: "inside-health-systems",
    number: "02",
    years: "2015–2019",
    label: "Inside health systems",
    line: "Designing coding and insurance software",
    icon: "software",
  },
  {
    id: "infrastructure",
    number: "03",
    years: "2019–2022",
    label: "The infrastructure years",
    line: "Field engineering and keeping systems running",
    icon: "network",
  },
  {
    id: "into-data",
    number: "04",
    years: "2022–2024",
    label: "Into data",
    line: "Business analysis and BI, then Finland",
    icon: "chart",
  },
  {
    id: "today",
    number: "05",
    years: "Today",
    label: "Putting it all to work",
    line: "Entrepreneurship, data engineering and VeriClaim",
    icon: "build",
    image: {
      src: "/images/claims-denial-dashboard.png",
      alt: "Claims denial dashboard built on synthetic data",
    },
  },
];
