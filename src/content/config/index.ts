import type {ConfigType} from "@content/config/Types";

export const linkedInUrl = "https://www.linkedin.com/in/renaud-lapo%C3%ABle-167106/";

export const config: ConfigType = {
  header: {
    rl: {
      key: "renaudlapoeledotme",
      url: (urlString: string) => urlString
    },
    navigation: {
      items: [
        {
          key: "about",
          url: "#hero",
          items: []
        },
        {
          key: "careerOverview",
          url: "#career-overview",
          items: [
            {key: "impacts", url: "#impacts"},
            {key: "works", url: "#works"},
            {key: "skills", url: "#skills"},
          ]
        },
        {
          key: "careerDetails",
          url: "#career-details",
          items: [
            {key: "experiences", url: "#experience"},
            {key: "certifications", url: "#certifications"},
            {key: "education", url: "#education"},
            {key: "languages", url: "#languages"},
          ]
        },
        {key: "contact", url: "#contact", items:[]},
      ]
    },
  },
  sections: {
    hero: {
      links: {
        toContactForm: { href: "#contact" },
      },
      availability: {
        isAvailable: true
      }
    }
  }
}
