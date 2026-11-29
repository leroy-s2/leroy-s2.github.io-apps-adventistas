import { ShieldCheck } from 'lucide-react';
import Seo from '../components/Seo';

const PrivacyPage = () => (
  <div className="min-h-screen px-4 pb-16 pt-24">
    <Seo
      title="Política de privacidad | Himnario Adventista"
      description="Consulta cómo el Himnario Adventista almacena y utiliza la información necesaria para su funcionamiento."
      path="/privacidad"
    />
    <main className="mx-auto max-w-4xl">
      <header className="glass-card mb-6 rounded-3xl p-6 md:p-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-adventist-accent/20">
          <ShieldCheck className="text-adventist-accent" size={26} />
        </div>
        <h1 className="mb-6 text-3xl font-bold text-white font-serif md:text-4xl">
          Política de privacidad
        </h1>
        <dl className="grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-gray-400">Aplicación</dt>
            <dd className="mt-1 font-medium text-white">Himnario Adventista</dd>
          </div>
          <div>
            <dt className="text-gray-400">Desarrollador</dt>
            <dd className="mt-1 font-medium text-white">Advent Link</dd>
          </div>
          <div>
            <dt className="text-gray-400">Última actualización</dt>
            <dd className="mt-1 font-medium text-white">29 de noviembre de 2026</dd>
          </div>
        </dl>
      </header>

      <article className="glass-card space-y-8 rounded-3xl p-6 text-gray-300 md:p-8">
        <section>
          <h2 className="mb-3 text-xl font-bold text-white font-serif">1. Introducción</h2>
          <p>
            Advent Link respeta la privacidad de los usuarios del Himnario Adventista. Esta política
            describe el tratamiento de la información relacionada con el funcionamiento de la aplicación.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-white font-serif">2. Información personal</h2>
          <p>
            La aplicación no requiere la creación de una cuenta ni el registro de información personal
            para acceder a sus funcionalidades principales.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-white font-serif">3. Almacenamiento local</h2>
          <p className="mb-3">
            La aplicación puede almacenar información en el dispositivo del usuario para garantizar su
            funcionamiento, incluyendo:
          </p>
          <ul className="list-disc space-y-2 pl-6 marker:text-adventist-accent">
            <li>Preferencias y configuraciones.</li>
            <li>Archivos multimedia descargados.</li>
            <li>Datos necesarios para el funcionamiento sin conexión.</li>
            <li>Archivos temporales relacionados con la reproducción de contenido.</li>
          </ul>
          <p className="mt-3">
            Esta información se utiliza para proporcionar las funcionalidades de la aplicación.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-white font-serif">
            4. Conexión a internet y servicios externos
          </h2>
          <p className="mb-3">
            El Himnario Adventista utiliza conexiones a internet para acceder a contenido multimedia y
            descargar archivos destinados al funcionamiento sin conexión.
          </p>
          <p>
            Los proveedores de infraestructura y distribución de contenido pueden procesar información
            técnica, como direcciones IP y registros de solicitudes, para garantizar la disponibilidad,
            seguridad y funcionamiento de sus servicios.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-white font-serif">5. Uso de la información</h2>
          <p>
            La información necesaria para el funcionamiento de la aplicación se utiliza para proporcionar
            sus funcionalidades, distribuir contenido y mantener la seguridad del servicio.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-white font-serif">6. Control de los datos</h2>
          <p className="mb-3">
            Los usuarios pueden administrar los archivos descargados y eliminar los datos almacenados
            localmente mediante las herramientas disponibles en la aplicación o en su sistema operativo.
          </p>
          <p>
            Asimismo, pueden solicitar información sobre el tratamiento de sus datos mediante los canales
            de contacto del desarrollador.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-white font-serif">7. Seguridad</h2>
          <p>
            Advent Link procura aplicar medidas técnicas razonables para proteger la información
            relacionada con el funcionamiento de la aplicación.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-white font-serif">8. Cambios en esta política</h2>
          <p>
            Esta política podrá actualizarse cuando se incorporen nuevas funcionalidades, servicios o
            cambios relacionados con el tratamiento de la información.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-white font-serif">9. Contacto</h2>
          <p className="mb-3">
            Para consultas relacionadas con esta política de privacidad, los usuarios pueden contactar
            con el desarrollador mediante el sitio web oficial de Advent Link:
          </p>
          <a
            href="https://apps-adventistas.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-adventist-accent underline decoration-adventist-accent/50 underline-offset-4 hover:text-white"
          >
            https://apps-adventistas.vercel.app/
          </a>
        </section>
      </article>
    </main>
  </div>
);

export default PrivacyPage;
