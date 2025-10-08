export default function TerminosYCondiciones() {
  return (
    <div className="min-h-screen bg-white text-[#274472] px-6 py-16 max-w-4xl mx-auto leading-relaxed">
      <h1 className="text-4xl font-bold mb-8 text-center">Términos y Condiciones</h1>

      <p className="mb-6">
        En <strong>HH Auditores y Consultores</strong>, nos comprometemos a ofrecer un servicio profesional,
        transparente y ético. Al acceder y utilizar nuestro sitio web, usted acepta los siguientes términos.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">1. Uso del sitio</h2>
      <p className="mb-6">
        El contenido del sitio tiene fines informativos y no constituye asesoría legal o contable. Las
        decisiones basadas en la información aquí proporcionada son responsabilidad del usuario.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">2. Propiedad intelectual</h2>
      <p className="mb-6">
        Todos los textos, logotipos e imágenes son propiedad de HH Auditores y Consultores. Está prohibida su
        reproducción sin autorización expresa.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">3. Privacidad y protección de datos</h2>
      <p className="mb-6">
        Los datos personales recolectados mediante el formulario de contacto se usan únicamente para fines de
        comunicación y asesoría. Consulte nuestro{" "}
        <a
          href="/aviso-de-privacidad"
          className="text-[#f5a623] font-semibold hover:underline"
        >
          Aviso de Privacidad
        </a>{" "}
        para conocer más sobre el manejo de su información.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">4. Modificaciones</h2>
      <p className="mb-6">
        Nos reservamos el derecho de actualizar los presentes términos en cualquier momento. Se recomienda
        revisarlos periódicamente.
      </p>

      <p className="mt-12 text-center text-sm text-gray-600">
        Última actualización: Octubre 2025
      </p>
    </div>
  );
}
