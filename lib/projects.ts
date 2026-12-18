export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  workCardTitle: string;
  description: string;
  details: string;
  client: string;
  year: string;
  category: string;
  cover: {
    src: string;
    alt: string;
  };
  workShowcase: {
    cardImage: string;
    background: string; // CSS color or image URL
    isImageBg?: boolean;
  };
  gallery: {
    heroWide: { src: string; alt: string };
    pairTopLeft: { src: string; alt: string };
    pairTopRight: { src: string; alt: string };
    midWide: { src: string; alt: string };
    bottomLeft: { src: string; alt: string };
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "cHkWIYk1F",
    slug: "figure-ai",
    title: "FIGURE-AI",
    workCardTitle: "figure-ai",
    description:
      "Figure is the first-of-its-kind AI robotics company bringing a general purpose humanoid to life.",
    details:
      "Figure is the first-of-its-kind AI hardware company bringing a general purpose humanoid robot to life.",
    client: "Figure AI",
    year: "2025",
    category: "3D Modelling & Rendering",
    cover: {
      src: "/images/QBRWSy2I75Mr05BdrILRJlEPQ0.png",
      alt: "Figure 02",
    },
    workShowcase: {
      cardImage: "/images/QBRWSy2I75Mr05BdrILRJlEPQ0.png",
      background: "/images/DiOickccrMLZB76F5aGM3pXo74I.png",
      isImageBg: true,
    },
    gallery: {
      heroWide: {
        src: "/images/jQ2yL9asf5zfbA0uXGqxBaayB1I.png",
        alt: "AI & Robotics",
      },
      pairTopLeft: {
        src: "/images/ZWTyXvcmnpCuRu1lLR90YmK3K8I.png",
        alt: "humanoid to life",
      },
      pairTopRight: {
        src: "/images/sBKu6ex2qgnGWdIGBGSlqEx4E.png",
        alt: "AI hardware",
      },
      midWide: {
        src: "/images/DiOickccrMLZB76F5aGM3pXo74I.png",
        alt: "Figure",
      },
      bottomLeft: {
        src: "/images/VYfZg2TkGtsL9TRfcHR7ZyFpv2o.png",
        alt: "Electric Humanoid",
      },
    },
  },
  {
    id: "c_eTFk8hj",
    slug: "skyline",
    title: "Skyline ✻",
    workCardTitle: "skyline",
    description:
      "A visual music experience where the NYC skyline is turned into a generative visualizer that syncs to live music performances or DJ sets.",
    details:
      "A visual music experience where the NYC skyline is turned into a generative visualizer that syncs to live music performances or DJ sets.",
    client: "NYC DJ Sets",
    year: "2024",
    category: "Print, Strategy",
    cover: {
      src: "/images/puj414H595kzAhvt64oqA5ABww.png",
      alt: "NYC ❤︎ DJ Sets",
    },
    workShowcase: {
      cardImage: "/images/puj414H595kzAhvt64oqA5ABww.png",
      background: "rgb(204, 29, 29)",
    },
    gallery: {
      heroWide: {
        src: "/images/DCmdVz9skJTjz6W55qmg2DAI.png",
        alt: "Skyline",
      },
      pairTopLeft: {
        src: "/images/5wfvPirRGpkaONmO8NHqhfZBPi8.png",
        alt: "DJ sets",
      },
      pairTopRight: {
        src: "/images/8fQCeWBNamiOwIEWhSgMkrlicI.png",
        alt: "Skyline Syncs",
      },
      midWide: {
        src: "/images/2L5YxJL48KYF1XgWCeVdSckePKs.png",
        alt: "Generative Visualizer",
      },
      bottomLeft: {
        src: "/images/FqbvVUsRpGU888C18gvwVEosas0.jpg",
        alt: "Skyline ❤︎ NY",
      },
    },
  },
  {
    id: "Tn70BRfB8",
    slug: "metropolis",
    title: "metropolis ✻",
    workCardTitle: "metropolis",
    description:
      "An immersive VR/AR experience that takes users through the vibrant energy of New York at night, featuring hyper-stylized visuals and soundscapes.",
    details:
      "An immersive VR/AR experience that takes users through the vibrant energy of New York at night, featuring hyper-stylized visuals and soundscapes.",
    client: "Metropolis Vibrant",
    year: "2024",
    category: "Creative Direction, Identity",
    cover: {
      src: "/images/fqruy48M5fsdiHIUYA7xzQZj5Zc.png",
      alt: "Metropolis AR Experience",
    },
    workShowcase: {
      cardImage: "/images/LTnOPpCgyRqaRh7fvSd4DPxOIE.jpg",
      background: "rgb(116, 61, 255)",
    },
    gallery: {
      heroWide: {
        src: "/images/hlfWUyBdOlkMW6YuND5YQctCzc.png",
        alt: "metropolis",
      },
      pairTopLeft: {
        src: "/images/IRoEdMOu9OyIjAZ49ORhh83ZHuI.png",
        alt: "immersive VR/AR experience",
      },
      pairTopRight: {
        src: "/images/MbNS0mmttyc2393ss3rMYdM8vwI.jpg",
        alt: "hyper-stylized visuals and soundscapes.",
      },
      midWide: {
        src: "/images/ZGqKCAHc0in4F5ZVxquHpEJJJLY.png",
        alt: "vibrant energy",
      },
      bottomLeft: {
        src: "/images/x4iaytwYLu0SFEMa6vkHMao05fA.png",
        alt: "Metropolis NYC",
      },
    },
  },
  {
    id: "Uuazp5n8W",
    slug: "broadway",
    title: "broadway ✻",
    workCardTitle: "broadway",
    description:
      "A mixed-media project that blends augmented reality and digital design to transform Broadway theaters into virtual gardens, viewable via AR apps.",
    details:
      "A mixed-media project that blends augmented reality and digital design to transform Broadway theaters into virtual gardens, viewable via AR apps.",
    client: "Broadway",
    year: "2024",
    category: "Brand Identity",
    cover: {
      src: "/images/LRUCWmHI5r6MQY8m0HVd8UfrCQ.png",
      alt: "Broadway Digital Design",
    },
    workShowcase: {
      cardImage: "/images/LhMDS3FVEOTl2C1W25A9eqXd8.png",
      background: "rgb(27, 204, 130)",
    },
    gallery: {
      heroWide: {
        src: "/images/n5aNP2OaUoTao2Lsz7XX02XJhk.png",
        alt: "digital design to transform Broadway",
      },
      pairTopLeft: {
        src: "/images/D8TIeJcEC3UN0nj3YRQ2sx26zg.jpg",
        alt: "Client 2024 ✤ Broadway",
      },
      pairTopRight: {
        src: "/images/rVQ2fPekKhv3dDgbUPBQoUJ94.jpg",
        alt: "virtual gardens",
      },
      midWide: {
        src: "/images/Z6sOae6InGszpKjylcxX44fVm8.png",
        alt: "Broadway ❤︎ Design",
      },
      bottomLeft: {
        src: "/images/LitWKH0w91iiypOLIdqoo5zkQKU.jpg",
        alt: "Broadway theaters",
      },
    },
  },
  {
    id: "mmtI94Cfw",
    slug: "vortex",
    title: "vortex ✻",
    workCardTitle: "vortex",
    description:
      "A digital experience that simulates stepping into a vortex of constantly shifting art, inspired by the diversity and dynamism of New York’s culture.",
    details:
      "A digital experience that simulates stepping into a vortex of constantly shifting art, inspired by the diversity and dynamism of New York’s culture.",
    client: "Vortex",
    year: "2024",
    category: "Print, Strategy",
    cover: {
      src: "/images/y5Rw9XoddPmfmzLyW4r7xqfq8Y.jpg",
      alt: "Vortex Digital Design",
    },
    workShowcase: {
      cardImage: "/images/y5Rw9XoddPmfmzLyW4r7xqfq8Y.jpg",
      background: "rgb(255, 142, 61)",
    },
    gallery: {
      heroWide: {
        src: "/images/DyzaXXbMYBHc6TYUVT4FK5ptT0.png",
        alt: "digital design to transform Broadway",
      },
      pairTopLeft: {
        src: "/images/5yC2pEmAojLBvxCrKsOLaCmds.jpg",
        alt: "Vortex 2024",
      },
      pairTopRight: {
        src: "/images/p6vzVsIW3dc5mtzRnIOsVc4lQx0.jpg",
        alt: "virtual gardens",
      },
      midWide: {
        src: "/images/ajMExHOF80esLKKQjk7giFvbA.png",
        alt: "Vortex Design",
      },
      bottomLeft: {
        src: "/images/eHwj2ouQQhHVLhxYjf7j3b1ZMw.webp",
        alt: "Vortex theaters",
      },
    },
  },
  {
    id: "zmv8fW3ou",
    slug: "streetlight",
    title: "streetlight ✻",
    workCardTitle: "streetlight",
    description:
      "A series of short digital films projected onto NYC streetlights, each telling a different story inspired by the people and energy of the city.",
    details:
      "A series of short digital films projected onto NYC streetlights, each telling a different story inspired by the people and energy of the city.",
    client: "Streetlight",
    year: "2024",
    category: "Creative Direction, Identity",
    cover: {
      src: "/images/D6bL0mu08L1Bpae9ksjVOEiltI.png",
      alt: "Streetlight Digital Design",
    },
    workShowcase: {
      cardImage: "/images/iSrwyLerrJzWPIdw5McDwXaeZOc.jpg",
      background: "rgb(255, 128, 128)",
    },
    gallery: {
      heroWide: {
        src: "/images/pccND0HCsQ9yDybt8XicWcInD4.png",
        alt: "Streetlight",
      },
      pairTopLeft: {
        src: "/images/jGb1HeQR2trdyeGBd0wx04Y3c.png",
        alt: "Streetlight 2024",
      },
      pairTopRight: {
        src: "/images/30CXpRC21JfAjCFAC49gFsx1s4.jpg",
        alt: "Streetlight Film",
      },
      midWide: {
        src: "/images/AHE25QCAMJjssnvNjeOgu1VQaY8.png",
        alt: "Streetlight Design",
      },
      bottomLeft: {
        src: "/images/kDcQxjChV4EwNuhX18J2lvH2dI.jpg",
        alt: "Streetlight NYC",
      },
    },
  },
  {
    id: "C7UqMNWMy",
    slug: "soundscapes",
    title: "soundscapes ✻",
    workCardTitle: "soundscapes",
    description:
      "An audiovisual project where NYC’s ambient sounds (subways, street performers, traffic) are converted into generative visuals for exhibitions or apps.",
    details:
      "An audiovisual project where NYC’s ambient sounds (subways, street performers, traffic) are converted into generative visuals for exhibitions or apps.",
    client: "soundscapes ✻",
    year: "2024",
    category: "Brand Identity",
    cover: {
      src: "/images/lIgxK56DEFCJyywbeqUVrUmVOI8.jpg",
      alt: "Digital Design",
    },
    workShowcase: {
      cardImage: "/images/lIgxK56DEFCJyywbeqUVrUmVOI8.jpg",
      background: "rgb(29, 69, 204)",
    },
    gallery: {
      heroWide: {
        src: "/images/yE2oDfQtZPovthoanlXIYLK6xE.png",
        alt: "soundscapes",
      },
      pairTopLeft: {
        src: "/images/nzZ506y9TLr5nM6Dm3Mx2RVbIt4.jpg",
        alt: "Client ✤ Soundscapes",
      },
      pairTopRight: {
        src: "/images/YHu5g1LKINn5YFxHTL8RGwXL9AU.jpg",
        alt: "NYC’s ambient",
      },
      midWide: {
        src: "/images/voAIGdjBBsUNgsqoGMP0HzsaJY.png",
        alt: "An audiovisual project",
      },
      bottomLeft: {
        src: "/images/mOJzpPOiR4S998iLGz6dcB2Y8U.jpg",
        alt: "generative visuals",
      },
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
