import { useEffect } from "react";
import Personas from "./components/Personas";



export default function App() {
  useEffect(() => {
    // Interceptar clics en enlaces que empiecen con "#"
    const links = document.querySelectorAll('a[href^="#"]');

    const handleClick = (event) => {
      event.preventDefault();
      const targetId = event.currentTarget.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);

      if (target) {
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - 80; // margen superior
        const startPosition = window.scrollY;
        const distance = targetPosition - startPosition;
        const duration = 900; // 🕐 duración total del scroll en milisegundos
        let start = null;

        const easeInOutQuad = (t) =>
          t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

        const step = (timestamp) => {
          if (!start) start = timestamp;
          const progress = timestamp - start;
          const time = Math.min(progress / duration, 1);
          const eased = easeInOutQuad(time);
          window.scrollTo(0, startPosition + distance * eased);

          if (progress < duration) {
            window.requestAnimationFrame(step);
          }
        };

        window.requestAnimationFrame(step);
      }
    };

    links.forEach((link) => link.addEventListener("click", handleClick));
    return () => links.forEach((link) => link.removeEventListener("click", handleClick));
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/Logo.png" alt="HH Auditores" className="w-12 h-12" />
            <h1 className="text-2xl font-semibold text-primary">
              HH Auditores y Consultores
            </h1>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
            <a href="#inicio" className="hover:text-primary transition">Inicio</a>
            <a href="#servicios" className="hover:text-primary transition">Servicios</a>
            <a href="#equipo" className="hover:text-primary transition">Nosotros</a>
            <a href="#contacto" className="hover:text-primary transition">Contacto</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section
        id="inicio"
        className="relative h-[90vh] flex items-center justify-center bg-[url('/assets7.png')] bg-cover bg-center text-white"
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-4">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Confianza y Precisión en Cada Balance
          </h2>
          <p className="max-w-2xl mx-auto mb-8 text-lg text-gray-200">
            Auditorías, contabilidad, determinación de cuotas e impuestos federales y locales.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="#contacto"
              className="px-8 py-3 bg-accent text-dark font-semibold rounded-full shadow hover:scale-105 transition"
            >
              Agendar cita
            </a>
            <a
              href="#servicios"
              className="px-8 py-3 border border-white text-white font-semibold rounded-full hover:bg-white hover:text-primary transition"
            >
              Ver servicios
            </a>
          </div>
        </div>
      </section>


      {/* Misión y Visión */}
<section id="mision-vision" className="py-24 bg-white">
  <div className="max-w-6xl mx-auto px-6">
    <h3 className="text-3xl font-bold text-primary text-center mb-16">
      En HH Auditores y Consultores
    </h3>

    <div className="grid md:grid-cols-2 gap-12 items-start">
      {/* Misión */}
      <div className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-lg transition">
        <h4 className="text-2xl font-semibold text-primary mb-4">Nuestra Misión</h4>
        <p className="text-gray-700 leading-relaxed text-lg">
          Nuestra misión es lograr una estabilidad en la situación financiera y fiscal
          de cada cliente, ya que consideramos que es un aporte esencial para el
          crecimiento y éxito de su empresa. Nos especializamos en brindar asesoría y
          atención personalizada para identificar áreas de oportunidad y diseñar
          estrategias específicas adaptadas al giro de cada negocio.
        </p>
      </div>

      {/* Visión */}
      <div className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-lg transition">
        <h4 className="text-2xl font-semibold text-primary mb-4">Nuestra Visión</h4>
        <p className="text-gray-700 leading-relaxed text-lg">
          Ser una firma reconocida por su profesionalismo, ética y compromiso, capaz de
          generar soluciones integrales que impulsen el desarrollo de las empresas y
          fortalezcan su posición financiera a largo plazo, contribuyendo al crecimiento
          sostenible del sector empresarial.
        </p>
      </div>
    </div>
  </div>
</section>


      {/* Servicios */}
      <section id="servicios" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-primary text-center mb-16">
            Nuestros Servicios
          </h3>

          <div className="flex flex-col space-y-24">
            {/* Servicio 1 */}
            <div className="flex flex-col md:flex-row items-center gap-10">
              <img src="/assets4.png" alt="Manejo de Nóminas" className="w-full md:w-1/2 rounded-2xl shadow-md" />
              <div className="md:w-1/2">
                
                <p className="text-gray-600 leading-relaxed text-lg">
                  Optimiza la administración de sueldos y prestaciones con precisión,
                  cumpliendo todas las obligaciones legales y fiscales ante las
                  autoridades correspondientes.
                </p>
              </div>
            </div>

            {/* Servicio 2 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-10">
              <img src="/assets6.png" alt="Contabilidades" className="w-full md:w-1/2 rounded-2xl shadow-md" />
              <div className="md:w-1/2">
                
                <p className="text-gray-600 leading-relaxed text-lg">
                  Brindamos una gestión financiera integral para empresas y
                  profesionales, asegurando registros contables precisos y estados
                  financieros confiables.
                </p>
              </div>
            </div>

            {/* Servicio 3 */}
            <div className="flex flex-col md:flex-row items-center gap-10">
              <img src="/assets2.png" alt="Determinación de Impuestos" className="w-full md:w-1/2 rounded-2xl shadow-md" />
              <div className="md:w-1/2">
                
                <p className="text-gray-600 leading-relaxed text-lg">
                  Calculamos de forma precisa tus obligaciones fiscales federales y
                  locales, garantizando el cumplimiento normativo y la optimización
                  tributaria de tu negocio.
                </p>
              </div>
            </div>

            {/* Servicio 4 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-10">
              <img src="/assets10.png" alt="Auditorías Financieras" className="w-full md:w-1/2 rounded-2xl shadow-md" />
              <div className="md:w-1/2">
               
                <p className="text-gray-600 leading-relaxed text-lg">
                  Realizamos revisiones financieras exhaustivas para garantizar la
                  transparencia, confianza y exactitud en tus reportes contables.
                </p>
              </div>
            </div>

            {/* Servicio 5 */}
            <div className="flex flex-col md:flex-row items-center gap-10">
              <img src="/assets8.png" alt="IMSS e INFONAVIT" className="w-full md:w-1/2 rounded-2xl shadow-md" />
              <div className="md:w-1/2">
                
                <p className="text-gray-600 leading-relaxed text-lg">
                  Brindamos asesoría integral en materia de seguridad social, ayudando
                  a cumplir correctamente con las disposiciones del IMSS e INFONAVIT.
                </p>
              </div>
            </div>

           
          </div>
        </div>
      </section>



<Personas />




      {/* Equipo */}
      <section id="equipo" className="py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-primary mb-8">Experiencia y Compromiso</h3>
          <p className="max-w-3xl mx-auto text-gray-700 mb-12">
            Nuestro equipo está conformado por contadores públicos certificados y auditores
            con más de 15 años de experiencia ayudando a empresas a mantener sus finanzas
            sanas y en cumplimiento.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="bg-white p-6 rounded-xl shadow w-64">
              <img src="/team1.jpg" alt="Auditor" className="rounded-lg mb-4" />
              <h4 className="text-lg font-semibold text-primary">Héctor Hernández</h4>
              <p className="text-sm text-gray-500">Socio Director</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow w-64">
              <img src="/team2.jpg" alt="Consultora" className="rounded-lg mb-4" />
              <h4 className="text-lg font-semibold text-primary">Karla Hinojosa</h4>
              <p className="text-sm text-gray-500">Socio Director</p>
            </div>
          </div>
        </div>
      </section>
{/* Contacto */}
<section id="contacto" className="py-24 bg-white">
  <div className="max-w-4xl mx-auto px-6 text-center">
    <h3 className="text-3xl font-bold text-primary mb-10">Contáctanos</h3>
    <p className="text-gray-700 mb-12 max-w-2xl mx-auto text-lg leading-relaxed">
      Puedes contactarnos llenando el formulario o enviándonos un mensaje directo por{" "}
      <span className="font-semibold text-[#25D366]">WhatsApp</span> dando clic en el ícono flotante. <br />
      Si deseas conocer más sobre nuestros servicios, abre nuestro{" "}
      <span className="font-semibold text-[#1E3A8A]">asistente virtual</span> en la esquina inferior derecha;
      él resolverá todas tus dudas.
    </p>

    <form
      className="space-y-6 bg-gray-50 p-8 rounded-xl shadow text-left"
      onSubmit={(e) => {
        e.preventDefault();

        const nombre = e.target.nombre.value.trim();
        const correo = e.target.correo.value.trim();
        const mensaje = e.target.mensaje.value.trim();

        const asunto = encodeURIComponent(`Consulta desde HH Auditores`);
        const cuerpo = encodeURIComponent(
          `Nombre: ${nombre}\nCorreo: ${correo}\n\nMensaje:\n${mensaje}`
        );

        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=e.hernandez@hh-ac.com.mx&su=${asunto}&body=${cuerpo}`;
        const outlookUrl = `https://outlook.live.com/mail/deeplink/compose?to=e.hernandez@hh-ac.com.mx&subject=${asunto}&body=${cuerpo}`;
        const mailtoUrl = `mailto:e.hernandez@hh-ac.com.mx?subject=${asunto}&body=${cuerpo}`;

        // Intentar Gmail primero
        const gmailTab = window.open(gmailUrl, "_blank");

        // Si Gmail no abre, intentar Outlook
        setTimeout(() => {
          if (!gmailTab || gmailTab.closed || typeof gmailTab.closed === "undefined") {
            const outlookTab = window.open(outlookUrl, "_blank");

            // Si tampoco abre Outlook, fallback a mailto
            setTimeout(() => {
              if (!outlookTab || outlookTab.closed || typeof outlookTab.closed === "undefined") {
                window.location.href = mailtoUrl;
              }
            }, 800);
          }
        }, 800);
      }}
    >
      <div>
        <label className="block text-sm font-medium mb-1">Nombre completo</label>
        <input
          type="text"
          name="nombre"
          required
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Correo electrónico</label>
        <input
          type="email"
          name="correo"
          required
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Mensaje</label>
        <textarea
          name="mensaje"
          rows="4"
          required
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
        ></textarea>
      </div>
      <button
        type="submit"
        className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-blue-900 transition"
      >
        Enviar mensaje
      </button>
    </form>
  </div>
</section>



    {/* Footer */}
<footer className="bg-dark text-gray-300 pt-16 pb-8">
  <div className="max-w-6xl mx-auto px-6 flex flex-col items-center text-center">
    <h3 className="text-3xl font-bold text-white mb-10">Estamos para ayudarte</h3>

    {/* Imagen */}
    <img
      src="/Logo bc.png"
      alt="HH Auditores y Consultores"
      className="w-full max-w-md rounded-2xl shadow mb-12"
    />

    {/* Información de contacto */}
    <div className="grid md:grid-cols-3 gap-12 text-left w-full max-w-4xl">
      {/* Teléfono */}
      <div>
        <h4 className="text-lg font-semibold text-accent underline underline-offset-4 mb-2">
          Número de teléfono
        </h4>
        <p className="text-gray-300 text-sm">55-61-19-11-08</p>
      </div>

      {/* Dirección */}
      <div>
        <h4 className="text-lg font-semibold text-accent underline underline-offset-4 mb-2">
          Dirección
        </h4>
        <p className="text-gray-300 text-sm leading-relaxed">
          Calle Correos 283, Colonia Evolución Poniente, C.P. 57708,<br />
          Nezahualcóyotl, Estado de México
        </p>
      </div>

      {/* Correo */}
      <div>
        <h4 className="text-lg font-semibold text-accent underline underline-offset-4 mb-2">
          Correo Electrónico
        </h4>
        <p className="text-gray-300 text-sm">
          e.hernandez@hh-ac.com.mx
        </p>
      </div>
    </div>

    {/* Línea divisoria */}
    <div className="w-full h-px bg-gray-700 my-12"></div>

    {/* Créditos + Enlaces legales */}
    <div className="text-center text-gray-400 text-sm space-y-3">
      <p>© 2025 HH Auditores y Consultores. Todos los derechos reservados.</p>
      <p>Diseñado con profesionalismo para tu tranquilidad fiscal.</p>
      <div className="flex justify-center gap-6 mt-4 text-sm">
        <a
          href="/terminos-y-condiciones"
          className="text-[#a3d9b1] hover:text-white underline underline-offset-4 transition"
        >
          Términos y Condiciones
        </a>
        <a
          href="/aviso-de-privacidad"
          className="text-[#a3d9b1] hover:text-white underline underline-offset-4 transition"
        >
          Aviso de Privacidad
        </a>
      </div>
    </div>
  </div>
</footer>
  


      {/* WhatsApp */}
      <a
        href="https://wa.me/5561191108?text=Hola%20👋%20quisiera%20agendar%20una%20sesión%20informativa%20contable."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-24 z-50 bg-[#25D366] w-16 h-16 rounded-full flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.2)] hover:scale-110 hover:shadow-[0_6px_20px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="white" className="w-8 h-8">
          <path d="M16 .667A15.331 15.331 0 0 0 .667 16c0 2.702.698 5.35 2.028 7.682L.667 31.333l7.806-2.007A15.26 15.26 0 0 0 16 31.333C24.85 31.333 31.333 24.85 31.333 16S24.85.667 16 .667zm0 28.271a12.998 12.998 0 0 1-6.623-1.789l-.475-.268-4.639 1.192 1.237-4.518-.307-.483A12.964 12.964 0 0 1 3 16.001c0-7.18 5.82-13 13-13 3.479 0 6.747 1.355 9.206 3.813A12.935 12.935 0 0 1 29 16c0 7.18-5.82 12.938-13 12.938zm7.433-9.737c-.403-.2-2.38-1.176-2.747-1.308-.368-.136-.635-.2-.902.2-.27.403-1.036 1.308-1.27 1.58-.232.27-.47.304-.873.102-.403-.2-1.7-.625-3.239-1.995-1.197-1.068-2.006-2.384-2.24-2.787-.232-.403-.025-.62.176-.82.179-.178.403-.47.605-.704.2-.232.268-.403.403-.67.136-.27.068-.503-.034-.704-.102-.2-.902-2.176-1.238-2.98-.325-.78-.656-.674-.902-.684h-.77c-.268 0-.704.1-1.07.503-.368.403-1.403 1.37-1.403 3.34s1.437 3.873 1.637 4.142c.2.27 2.825 4.313 6.846 6.053.957.413 1.7.658 2.28.84.957.305 1.826.262 2.513.159.767-.114 2.38-.97 2.717-1.905.336-.937.336-1.738.232-1.905-.1-.17-.37-.27-.77-.47z" />
        </svg>
      </a>


{/* Banner de cookies y Términos */}
{!document.cookie.includes("hhCookieConsent=") && (
  <div className="fixed bottom-0 left-0 w-full bg-[#274472] text-white text-sm md:text-base py-4 px-6 flex flex-col md:flex-row items-center justify-center md:justify-center gap-4 shadow-lg z-50">
    <p className="text-center md:text-left leading-snug max-w-[600px]">
      🍪 Este sitio utiliza cookies para mejorar tu experiencia, analizar el tráfico y ofrecer contenido relevante.{" "}
      Al continuar navegando, aceptas nuestros{" "}
      <a
        href="/terminos-y-condiciones"
        className="underline text-[#a3d9b1] hover:text-white transition"
      >
        Términos y Condiciones
      </a>{" "}
      y nuestro{" "}
      <a
        href="/aviso-de-privacidad"
        className="underline text-[#a3d9b1] hover:text-white transition"
      >
        Aviso de Privacidad
      </a>.
    </p>
    <div className="flex gap-2 mt-2 md:mt-0">
      <button
        onClick={() => {
          const expiry = new Date();
          expiry.setMonth(expiry.getMonth() + 6);
          document.cookie = `hhCookieConsent=essential; expires=${expiry.toUTCString()}; path=/; SameSite=Lax`;
          window.location.reload();
        }}
        className="bg-white text-[#274472] font-semibold px-4 py-2 rounded-full hover:bg-[#ededed] transition"
      >
        Solo esenciales
      </button>
      <button
        onClick={() => {
          const expiry = new Date();
          expiry.setMonth(expiry.getMonth() + 6);
          document.cookie = `hhCookieConsent=all; expires=${expiry.toUTCString()}; path=/; SameSite=Lax`;
          window.location.reload();
        }}
        className="bg-[#a3d9b1] text-[#274472] font-semibold px-4 py-2 rounded-full hover:bg-[#94cea6] transition"
      >
        Aceptar todas
      </button>
    </div>
  </div>
)}



    </div>
  );
}
