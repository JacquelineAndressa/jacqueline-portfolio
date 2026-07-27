import kasaImg from "../assets/images/projects/kasa.jpg";
import sophieBluelImg from "../assets/images/projects/sophie-bluel.jpg";
import ninaCarducciImg from "../assets/images/projects/nina-carducci.jpg";
import bookiImg from "../assets/images/projects/booki.jpg";
import myOldGrimoireImg from "../assets/images/projects/my-old-grimoire.jpg";

export const projects = [
  {
    slug: "kasa",
    title: "Kasa",
    tagline: "Apartment rental platform",
    description:
      "I built Kasa, a property rental website, using React and React Router. The site has a home page with property listings, a detail page for each property, and an about page. I focused on building reusable components and keeping all the routing in a single file.",
    tech: ["React", "React Router", "Vite", "Sass"],
    challenges:
      "The biggest challenge was the responsive design for the property page — the layout had to reorganize completely between desktop and mobile, and it took several tries to get right. I also built an image carousel that loops infinitely, and I had to handle two different 'page not found' cases: one for wrong URLs, and one for property IDs that don't exist.",
    whatILearned:
      "This project helped me understand React fundamentals like components, props, state, and hooks — I used useState, useEffect, useParams, and useLocation. I also learned React Router for navigation, and how to use Sass mixins to write responsive styles without repeating code.",
    image: kasaImg,
    github: "https://github.com/JacquelineAndressa/kasa-apartment-rental",
    demo: "https://kasa-apartment-rental.netlify.app",
  },
  {
    slug: "sophie-bluel",
    title: "Sophie Bluel",
    tagline: "Interior designer portfolio (dynamic content)",
    description:
      "I built a dynamic portfolio website for an interior designer, using JavaScript and a REST API. Users can browse projects by category, and admins can log in to add or delete projects through a modal window. The gallery updates automatically, without reloading the page.",
    tech: ["JavaScript", "DOM", "HTML", "CSS"],
    challenges:
      "The biggest challenge was learning how to use a REST API with JavaScript. I used `fetch` for asynchronous requests and JWT tokens for login. I also handled form validation and updated the DOM after adding or deleting a project. Understanding `async/await` and organizing my code into reusable functions was hard at first.",
    whatILearned:
      "This project was an important step in learning JavaScript. I learned how to work with the DOM, use `async/await`, connect to an API, and handle login with JWT tokens. I also got better at reading, debugging, and organizing my code.",
    image: sophieBluelImg,
    github: "https://github.com/JacquelineAndressa/sophie-bluel-portfolio",
    demo: "",
  },
  {
    slug: "nina-carducci",
    title: "Nina Carducci",
    tagline: "Photographer portfolio — SEO & accessibility",
    description:
      "I optimized a photographer's website to improve its performance, SEO, and accessibility. I used Lighthouse and WAVE to audit the site, fixed JavaScript bugs, added local SEO with Schema.org, improved the metadata, and wrote a report about all the changes.",
    tech: ["HTML", "CSS", "JavaScript"],
    challenges:
      "The biggest challenge was choosing which improvements would have the most impact, without making unnecessary changes. I also used Chrome DevTools to fix bugs in the gallery navigation and category filters, while making sure my changes didn't break the website.",
    whatILearned:
      "This project helped me understand SEO, semantic HTML, accessibility, and website performance better. I learned how to audit a website with Lighthouse and WAVE, add structured data with Schema.org, optimize metadata and images, debug with Chrome DevTools, and write a professional report.",
    image: ninaCarducciImg,
    github: "https://github.com/JacquelineAndressa/nina-carducci-seo",
    demo: "",
  },
  {
    slug: "booki",
    title: "Booki",
    tagline: "Travel & accommodation booking landing page",
    description:
      "I built a responsive travel booking website based on a Figma design, using HTML5 and CSS. I focused on following the design closely and making it work well on desktop, tablet, and mobile.",
    tech: ["HTML", "CSS"],
    challenges:
      "The biggest challenge was adapting the desktop layout for tablet and mobile while keeping it close to the design. I used Flexbox to manage the layout and spacing. To fix CSS conflicts, I changed the existing code instead of adding new rules on top.",
    whatILearned:
      "This project helped me understand responsive design, semantic HTML, and Flexbox better. I also got better at finding and fixing layout problems, and at turning a Figma design into a real webpage.",
    image: bookiImg,
    github: "https://github.com/JacquelineAndressa/booki-travel-website",
    demo: "",
  },
  {
    slug: "my-old-grimoire",
    title: "My Old Grimoire",
    tagline: "Book-sharing platform — backend API",
    description:
      "My Old Grimoire is a full-stack book listing and rating platform. I built the entire back end using Node.js, Express, and MongoDB, creating a RESTful API that handles user authentication, book management, image uploads, and a rating system.",
    tech: ["Node.js", "Express", "MongoDB"],
    challenges:
      "The biggest challenges were handling image uploads with Multer and Sharp, and implementing secure authentication with JWT to ensure only the book's creator could edit or delete it. I also had to implement proper email validation using a regex pattern following the W3 email specification, ensuring only valid email addresses are accepted during registration.",
    whatILearned:
      "I learned how to build a complete RESTful API from scratch, structure a back-end project using the MVC pattern, and implement secure authentication with JWT and bcrypt. I also learned how to work with file uploads and image optimization, how middleware works in Express, and how to connect a Node.js application to a cloud database using MongoDB Atlas and Mongoose.",
    image: myOldGrimoireImg,
    github: "https://github.com/JacquelineAndressa/my-old-grimoire-backend",
    demo: "",
  },
];
