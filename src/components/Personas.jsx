export default function Personas() {
  return (
    <section id="personas" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-bold text-primary mb-16">
          Tipos de Contribuyentes
        </h3>

        {/* Bloque combinado sin imágenes */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Personas Morales */}
          <div>
            <h4 className="text-2xl font-semibold text-primary mb-6">
              Personas Morales
            </h4>
            <ul className="space-y-2 text-gray-700 text-lg text-left max-w-md mx-auto">
              <li>🏗️ Constructoras</li>
              <li>📄 Presentación de SIROC</li>
              <li>🏢 Inmobiliarias</li>
              <li>💼 Prestadoras de servicios</li>
              <li>🧾 REPSE</li>
              <li>📊 ICSOE</li>
              <li>📂 SISUB</li>
              <li>🛒 Comercializadoras</li>
              <li>⛽ Gasolineras</li>
            </ul>
          </div>

          {/* Personas Físicas */}
          <div>
            <h4 className="text-2xl font-semibold text-primary mb-6">
              Personas Físicas
            </h4>
            <ul className="space-y-2 text-gray-700 text-lg text-left max-w-md mx-auto">
              <li>📊 RESICO</li>
              <li>🏠 Arrendamiento</li>
              <li>🧾 Servicios Profesionales</li>
              <li>🏗️ Actividades Empresariales</li>
              <li>💻 Plataformas Digitales</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
