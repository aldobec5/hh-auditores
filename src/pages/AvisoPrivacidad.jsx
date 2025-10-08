export default function AvisoPrivacidad() {
  return (
    <div className="min-h-screen bg-white text-[#274472] px-6 py-16 max-w-4xl mx-auto leading-relaxed">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Aviso de Privacidad
      </h1>

      <p className="mb-6">
        En <strong>HH Auditores y Consultores</strong>, estamos comprometidos con la
        protección de los datos personales de nuestros clientes, proveedores y
        visitantes, conforme a la Ley Federal de Protección de Datos Personales
        en Posesión de los Particulares (LFPDPPP).
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        1. Responsable del tratamiento de sus datos
      </h2>
      <p className="mb-6">
        HH Auditores y Consultores, con domicilio en Calle Correos 283, Colonia
        Evolución Poniente, Nezahualcóyotl, Estado de México, C.P. 57708, es el
        responsable del uso y protección de sus datos personales.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        2. Finalidades del tratamiento
      </h2>
      <p className="mb-6">
        Los datos personales que recabamos serán utilizados para:
      </p>
      <ul className="list-disc list-inside mb-6 text-gray-700">
        <li>Brindar servicios contables, fiscales y de auditoría.</li>
        <li>Elaborar cotizaciones, contratos y documentación administrativa.</li>
        <li>Enviar información relevante o recordatorios sobre nuestros servicios.</li>
        <li>Cumplir obligaciones legales y regulatorias.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        3. Datos personales que se recaban
      </h2>
      <p className="mb-6">
        Podemos solicitar datos como nombre, correo electrónico, teléfono,
        razón social y RFC, únicamente con fines profesionales y de contacto.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        4. Derechos ARCO
      </h2>
      <p className="mb-6">
        Usted tiene derecho a acceder, rectificar, cancelar u oponerse al
        tratamiento de sus datos personales (Derechos ARCO). Para ejercerlos,
        puede enviar un correo a{" "}
        <a
          href="mailto:e.hernandez@hh-ac.com.mx"
          className="text-[#f5a623] font-semibold hover:underline"
        >
          e.hernandez@hh-ac.com.mx
        </a>{" "}
        con el asunto “Derechos ARCO”.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        5. Cambios al aviso de privacidad
      </h2>
      <p className="mb-6">
        Nos reservamos el derecho de modificar este aviso para cumplir con
        actualizaciones legales o internas. Cualquier cambio será publicado en
        este mismo sitio web.
      </p>

      <p className="mt-12 text-center text-sm text-gray-600">
        Última actualización: Octubre 2025
      </p>
    </div>
  );
}
