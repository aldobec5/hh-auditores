export default function Personas() {
  return (
    <section id="personas" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-bold text-primary mb-16">
          Tipos de Contribuyentes
        </h3>

        {/* Personas Morales */}
        <div className="mb-20">
          <div className="w-full h-[380px] rounded-2xl overflow-hidden shadow-lg mb-8">
            <img
              src="/assets10.png"
              alt="Personas Morales"
              className="w-full h-full object-cover"
            />
          </div>
          <ul className="space-y-3 text-gray-700 text-lg text-left max-w-xl mx-auto">
            <li>🏗️ Constructoras</li>
            <li>* Presentación de SIROC</li>
            <li>🏢 Inmobiliarias</li>
            <li>💼 Prestadoras de servicios</li>
            <li>* REPSE</li>
            <li>* ICSOE</li>
            <li>* SISUB</li>
            <li>🛒 Comercializadoras</li>
            <li>⛽ Gasolineras</li>
          </ul>
        </div>

        {/* Personas Físicas */}
        <div>
          <div className="w-full h-[380px] rounded-2xl overflow-hidden shadow-lg mb-8">
            <img
              src="/assets11.png"
              alt="Personas Físicas"
              className="w-full h-full object-cover"
            />
          </div>
          <ul className="space-y-3 text-gray-700 text-lg text-left max-w-xl mx-auto">
            <li>📊 RESICO</li>
            <li>🏠 Arrendamiento</li>
            <li>🧾 Servicios Profesionales</li>
            <li>🏗️ Actividades Empresariales</li>
            <li>💻 Plataformas Digitales</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
