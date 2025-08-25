import heropng from "./hero.png";
import Sponser1 from "./Sponser1.png";
import Sponser2 from "./Sponser2.png";
import Sponser3 from "./Sponser3.png";
import Sponser4 from "./Sponser4.png";
import Sponser5 from "./Sponser5.png";
import Services1 from "./Services1.png";
import Services2 from "./Services2.png";
import Services3 from "./Services3.png";
import d_logo1 from "./d_logo1.svg";
import d_logo2 from "./d_logo2.svg";
import d_logo3 from "./d_logo3.svg";
import d_logo4 from "./d_logo4.svg";
import settingSvg from "./settingicon.svg";
import arch_1 from "./arch_1.png";
import c_bg from "./c_bg.png";
import story_bg from "./story_bg.png";
import news_1 from "./news_1.png";
import news_2 from "./news_2.png";
import news_3 from "./news_3.png";
import projectImage1 from "./project_col_1.png";
import projectImage2 from "./project_col_2.png";
import projectImage3 from "./project_col_3.png";
import projectImage4 from "./project_col_4.png";
import arrow_logo from "./arrow_logo.svg";
import instaicon from "./f_insta_icon.svg";
import linkedinicon from "./f_linkedin_icon.svg";
import twittericon from "./f_twitter_icon.svg";
import c_img1 from "./cust_img1.png";
import quote_icon from "../assets/quote-icon.svg";

export const assets = {
  heropng,
  settingSvg,
  c_bg,
  arch_1,
  story_bg,
};

export const pageContent = {
  navbar: {
    logo: {
      title: "General",
      highlight: "Project",
    },
    menuItems: [
      "Home",
      "Services",
      "Find a Team",
      "About Us",
      "Articles",
      "Portfolio",
      "Contact Us",
    ],
  },
  heroSection: {
    heading: "We Provide Architectural design and Construction",
    subHeading:
      "More than 100 building and housing projects that we have built. The building owner chose us over other contractors in Jakarta, because our work is different",
    ctaButton: "Discover More",
    stats: [
      {
        value: "300",
        label: "Happy Client",
      },
      {
        value: "900",
        label: "Amazing Projects",
      },
      {
        value: "20",
        label: "Awards Winning",
      },
    ],
    plus: "+",
  },
  aboutSection: {
    title: "General Project",
    highlight: {
      year: "25",
      yeartext: "Years",
      label: "Operated",
    },
    description:
      "As a trusted general project that has been operating for 25 years, our commitment is always to prioritize our client satisfaction",
  },
  clientsSection: {
    logos: [
      {
        name: "Google",
        url: Sponser1,
      },
      {
        name: "Microsoft",
        url: Sponser2,
      },
      {
        name: "IBM",
        url: Sponser3,
      },
      {
        name: "Netflix",
        url: Sponser4,
      },
      {
        name: "Amazon",
        url: Sponser5,
      },
    ],
  },
  servicesSection: {
    heading: "Our Excellent Services",
    description:
      "Check out our best service you can possibly order in building your company and don’t forget to ask via our email or our customer service if you are interested in using our services",
    services: [
      {
        title: "Industrial",
        description:
          "Industrial development is our main line of business. We do Factory Construction, Warehouse and others",
        image: Services1,
      },
      {
        title: "Commercial",
        description:
          "Our experience building in the Commercial field includes Showrooms, Supermalls and Office Buildings",
        image: Services2,
      },
      {
        title: "Residential",
        description:
          "Residential development is the beginning that has shaped us to this day. Our development includes Houses & Apartments",
        image: Services3,
      },
    ],
  },
  differenceSection: {
    heading: "What Make Us Different?",
    description:
      "Check out our best service you can possibly orders in building your company and don’t forget to ask via our email or our customer service if you are interested in using our services",
    items: [
      {
        title: "Experienced",
        description:
          "Our experience of 25 years of building and making achievements in the world of development",
        logo: d_logo1,
      },
      {
        title: "Competitive Price",
        description:
          "The prices we offer you are very competitive without reducing the quality of the company's work in the slightest",
        logo: d_logo2,
      },
      {
        title: "On Time",
        description:
          "We prioritize the quality of our work and finish it on time",
        logo: d_logo3,
      },
      {
        title: "Best Materials",
        description:
          "The material determines the building itself so we recommend that you use the best & quality materials in its class",
        logo: d_logo4,
      },
    ],
  },
  teamSection: {
    heading: "Meet and talk with our best architecture",
    description:
      "All our teams are professional and competent in their fields and will help you realize your dream building with the excellent result.",
    featured: {
      name: "Dianne Russell",
      title: "Senior Architect",
      description:
        "More than 20 years of experience in the field architecture and has worked on project up to 100+",
    },
    ctaButtons: {
      label1: "See all team",

      label2: "How it works",
    },
  },
  storySection: {
    heading: "Our Story Who we are",
    description:
      "Established in 1992, PT. Wahana Cipta operates as a General Contracting company with a footprint that we have planted throughout Indonesia. Initially, we focused on construction in the field of residential housing development in Jakarta. As the company grows, now we are present as a reliable...",
    ctaButton: "See More",
  },
  newsSection: {
    heading: "News & Update",
    posts: [
      {
        date: {
          day: "12",
          month: "Jan",
        },
        title: "Elements of Content in Epoxy Paint",
        description:
          "Epoxy paint and epoxy floor contractor. Have you heard the two terms? And what does that have to do with the construction of existing buildings? Epoxy itself is included in the type of resin...",
        link: "/news/epoxy-paint",
        image: news_1,
      },
      {
        date: {
          day: "12",
          month: "Jan",
        },
        title: "5 Right Steps in Warehouse Planning and Construction",
        description:
          "Planning the construction of a warehouse for both industrial, personal and other goods storage must be done carefully. When the planning is done properly, the construction is...",
        link: "/news/warehouse-planning",
        image: news_2,
      },
      {
        date: {
          day: "12",
          month: "Jan",
        },
        title: "The Right Solution to Build a Sturdy Type 45 House",
        description:
          "Having a solid home is certainly everyone's dream. How not, the house is a place where the residents can rest and take shelter from the bad weather...",
        link: "/news/sturdy-house",
        image: news_3,
      },
    ],
  },
  projectCollectionSection: {
    ctaButton_logo: arrow_logo,
    heading: "Our collection best project",
    projects: [
      {
        title: "Bermuda Tower",
        image: projectImage1,
        status: "Project Pending",
      },
      {
        title: "Treasury Tower",
        image: projectImage2,
        status: "Project Completed",
      },
      {
        title: "The Tower",
        image: projectImage3,
        status: "Project Pending",
      },
      {
        title: "Moon Tower",
        image: projectImage4,
        status: "Project Pending",
      },
    ],
  },
  customerSection: {
    heading: "What we have done & what our Customers say",
    quoteIcon: quote_icon,

    description:
      "We are to help you build a excellent build, with us nothing is impossible. See what we have done and what they have to say about our work perform.",
    testimonials: [
      {
        name: "Jacob Molen",
        quote:
          "We like the final result this project, in extraordinary and also provides the best service to the client",
        image: c_img1,
      },
      {
        name: " Molen",
        quote:
          "in extraordinary and also provides the best service to the client",
        image: c_bg,
      },
    ],
    navigation: {
      prev: "←",
      next: "→",
    },
  },

  footerSection: {
    about: {
      title: "General Project",
      description:
        "is a general contractor company based in Jakarta. More than 25 years of experience in building and carving out Indonesia's development.",
      socials: [
        { name: "Google", icon: linkedinicon, url: "#" },
        { name: "Twitter", icon: twittericon, url: "#" },
        { name: "Instagram", icon: instaicon, url: "#" },
        { name: "LinkedIn", icon: linkedinicon, url: "#" },
      ],
    },
    links: {
      heading1: "Company",
      heading2: "More",
      company: [
        { label: "About", url: "#" },
        { label: "How it Works", url: "#" },
        { label: "Term", url: "#" },
        { label: "Privacy Policy", url: "#" },
      ],
      more: [
        { label: "Documentation", url: "#" },
        { label: "License", url: "#" },
      ],
    },
  },
};
