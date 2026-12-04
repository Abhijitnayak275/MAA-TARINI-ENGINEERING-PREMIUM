export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  location: string;
  image: string;
  description: string;
  scope: string[];
}

export const projectsData: Project[] = [
  {
    id: "industrial-fabrication",
    number: "01",
    title: "Industrial Fabrication",
    category: "Fabrication",
    location: "Location to be updated",
    image: "/images/projects/project-01.png",
    description:
      "Industrial fabrication work focused on accurate measurements, material handling and quality workmanship.",
    scope: [
      "Fabrication work",
      "Material preparation",
      "Structural components",
    ],
  },
  {
    id: "structural-erection",
    number: "02",
    title: "Structural Erection",
    category: "Erection",
    location: "Location to be updated",
    image: "/images/projects/project-02.png",
    description:
      "Structural erection work carried out with attention to installation requirements, alignment and site coordination.",
    scope: [
      "Structural installation",
      "On-site assembly",
      "Installation coordination",
    ],
  },
  {
    id: "irrigation-infrastructure",
    number: "03",
    title: "Irrigation Infrastructure",
    category: "Irrigation",
    location: "Location to be updated",
    image: "/images/projects/irrigation-01.png",
    description:
      "Irrigation-related infrastructure work planned around project specifications and site requirements.",
    scope: [
      "Irrigation infrastructure",
      "Water distribution work",
      "Site coordination",
    ],
  },
  {
    id: "construction-work",
    number: "04",
    title: "Construction Work",
    category: "Construction",
    location: "Location to be updated",
    image: "/images/projects/project-02.png",
    description:
      "Construction-related work focused on practical execution, coordination and workmanship.",
    scope: [
      "Construction activities",
      "Site development",
      "Project coordination",
    ],
  },
];