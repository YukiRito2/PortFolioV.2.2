AOS.init();

//  Tech Stacks cards

const techStackCards = document.querySelector(".techstack-box");
const techStack = [
  {
    langImage: "assets/images/techstack-page/html.png",
    langName: "HTML",
    langDesc: "<li>Estructura semántica y accesible en todas mis webs, desde los primeros proyectos hasta las landings para negocios.</li>",
  },
  {
    langImage: "assets/images/techstack-page/css.png",
    langName: "CSS / SCSS",
    langDesc: "<li>Maquetación responsive, animaciones y temas claro/oscuro.</li>",
  },
  {
    langImage: "assets/images/techstack-page/javascript.png",
    langName: "JavaScript",
    langDesc: "<li>Lógica de herramientas sin dependencias (quizzes de redes, Neon Snake) y frontends con APIs propias.</li>",
  },
  {
    langImage: "assets/images/techstack-page/typescript.svg",
    langName: "TypeScript",
    langDesc: "<li>Base de mis proyectos React recientes y de la app de facturación (frontend y backend).</li>",
  },
  {
    langImage: "assets/images/techstack-page/react.png",
    langName: "React",
    langDesc: "<li>Webs para negocios como Ecuanet, Joggys Tours y Celina Studio, con Vite y Framer Motion.</li>",
  },
  {
    langImage: "assets/images/techstack-page/tailwindcss.svg",
    langName: "Tailwind CSS",
    langDesc: "<li>Sistema de estilos de casi todos mis proyectos React.</li>",
  },
  {
    langImage: "assets/images/techstack-page/node.png",
    langName: "Node.js / Express",
    langDesc: "<li>APIs y servidores puente: cotizador con PostgreSQL y JWT, conexión TikTok Live → Roblox.</li>",
  },
  {
    langImage: "assets/images/techstack-page/python.png",
    langName: "Python",
    langDesc: "<li>Automatización y utilidades: OCR en pantalla, Selenium, Tkinter, MoviePy, procesamiento de imágenes.</li>",
  },
  {
    langImage: "assets/images/techstack-page/postgresql.svg",
    langName: "Bases de datos",
    langDesc: "<li>PostgreSQL, MySQL y SQLite en proyectos con backend.</li>",
  },
  {
    langImage: "assets/images/techstack-page/php.svg",
    langName: "PHP",
    langDesc: "<li>Sistemas de gestión: sistema de ventas y tienda con carrito.</li>",
  },
  {
    langImage: "assets/images/techstack-page/figma.svg",
    langName: "Figma",
    langDesc: "<li>Diseño de interfaces y prototipos antes de programar.</li>",
  },
  {
    langImage: "assets/images/techstack-page/git.png",
    langName: "Git y GitHub",
    langDesc: "<li>Control de versiones y despliegues en GitHub Pages, Vercel y Netlify.</li>",
  },
];

const displayTechStacksCards = () => {
  const entireCardTemplate =
  techStack.map((stack)=> {
      return `        
    <div class="row page-content techstackcards" data-aos="fade-up" data-aos-easing="linear" data-aos-delay="0" data-aos-duration="400"> 
        <div class="tech_card">
            <div class="card_img">
                <img src ="${stack.langImage}" class="featured_image">
            </div>
            <div class="card_header">
                <header>
                    <div class="text-center langName">
                        <h4>${stack.langName}</h4>
                    </div>
                </header>
                <ul class="description">
                ${stack.langDesc}
            </ul>
            </div>
        </div>
    </div>
      `}).join('');
  techStackCards.innerHTML = entireCardTemplate;
};
// displayTechStacksCards(techStack)
document.addEventListener("DOMContentLoaded", displayTechStacksCards);
