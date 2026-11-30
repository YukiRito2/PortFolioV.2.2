AOS.init(); 

//  Work experience cards asd

const experiencecards = document.querySelector(".experience-cards");
const exp = [
  {
    title: "Desarrollo web para negocios",
    cardImage: "assets/images/project-page/ecuanet.jpg",
    place: "Andorra · España · Perú",
    time: "(2026)",
    desp: "<li>Webs para negocios reales: Ecuanet (limpieza, Andorra), Joggys Tours y APTTUR (transporte turístico, Perú) y Celina Estilo Que Une (bisutería, La Seu d'Urgell).</li><li>Herramientas internas a medida: cotizador de vuelos multiusuario con Node.js y PostgreSQL, formulario de envíos de dinero y una app de facturación para una carpintería.</li><li>Sitios multidioma (ES, CA, FR, EN), responsive y con contacto directo por WhatsApp.</li>",
  },
  {
    title: "Juegos interactivos para directos",
    cardImage: "assets/images/project-page/roblox-carreras.jpg",
    place: "TikTok Live + Roblox",
    time: "(2026)",
    desp: "<li>Carrera Arcade: los espectadores entran con su usuario de Roblox y compiten con hasta 60 avatares en 4 mundos.</li><li>Palacio de Hielo y Neon Snake TOP: dinámicas que reaccionan a comentarios, likes y regalos en tiempo real.</li><li>Servidor puente en Node.js/Express que conecta TikFinity con Roblox por WebSocket y HTTP.</li>",
  },
  {
    title: "Redes, ciberseguridad y automatización",
    cardImage: "assets/images/project-page/cabeceras.jpg",
    place: "Formación y proyectos propios",
    time: "(2024 - 2026)",
    desp: "<li>Herramientas de estudio para redes: práctica de cabeceras TCP/UDP/IPv4/Ethernet y un examen del modelo OSI y TCP/IP.</li><li>Automatización con Python: OCR en pantalla, compresor de vídeos, gestor de rutas de proyectos y utilidades de imagen.</li><li>Pruebas de concepto de seguridad en entornos controlados.</li>",
  },
];

const showCards2 = () => {
  let output = "";
  exp.forEach(
    ({ title, cardImage, place, time, desp }) =>
      (output += `        
    <div class="col gaap" data-aos="fade-up" data-aos-easing="linear" data-aos-delay="100" data-aos-duration="400"> 
      <div class="card card1">
        <img src="${cardImage}" class="featured-image"/>
        <article class="card-body">
          <header>
            <div class="title">
              <h3>${title}</h3>
            </div>
            <p class="meta">
              <span class="pre-heading">${place}</span><br>
              <span class="author">${time}</span>
            </p>
            <ol>
              ${desp}
            </ol>
          </header>
        </article>
      </div>
    </div>
      `)
  );
  experiencecards.innerHTML = output;
};
document.addEventListener("DOMContentLoaded", showCards2);
