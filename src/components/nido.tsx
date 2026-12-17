import type { ReactNode } from "react";
import { MAPS_URL } from "./data-block";
import { Sorbito } from "./sorbito";

type Seccion = {
  id: string;
  titulo: string;
  respuestas: [string, ReactNode][];
};

const colores = [
  ["Azul Sorbo", "#0D34E9", "bg-azul"],
  ["Noche", "#00072C", "bg-noche"],
  ["Nieve", "#FBFBFA", "bg-nieve"],
  ["Rubor", "#EED2E2", "bg-rubor"],
] as const;

const mezcla = [
  ["Producto y experiencia", "30 %"],
  ["Laboratorio y educación", "20 %"],
  ["Humor y entretenimiento", "15 %"],
  ["Tecnología e innovación", "15 %"],
  ["Personas e historia de Sorbo", "10 %"],
  ["Comunidad y novedades", "10 %"],
] as const;

function Paleta() {
  return (
    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
      {colores.map(([nombre, valor, fondo]) => (
        <li key={valor}>
          <div
            className={`h-14 ${fondo} ${fondo === "bg-nieve" ? "border border-azul/20" : ""}`}
          />
          <p className="mt-2 font-mono text-[13px] uppercase tracking-[0.08em]">
            {nombre}
          </p>
          <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-noche/70">
            {valor}
          </p>
        </li>
      ))}
    </ul>
  );
}

const secciones: Seccion[] = [
  {
    id: "marca",
    titulo: "La marca",
    respuestas: [
      [
        "¿Por qué abrí Sorbo?",
        <div className="space-y-4">
          <p>
            Siempre que algo me gusta, quiero compartirlo. El café empezó como
            un hobby. Abrí Sorbo por el gusto de preparar algo que me apasiona y
            compartirlo con alguien más.
          </p>
          <p>
            También hay algo de competencia en mí. En Salta extrañaba encontrar,
            en un mismo lugar, todos los cuidados que para mí hacen a un buen
            café. Quería ver si podía hacerlo y, sobre todo, si podía sostenerlo
            todos los días.
          </p>
          <p>
            Trabajo en desarrollo de software y control de calidad. En la barra
            me hago una pregunta muy parecida a la que me hago cuando programo:
            si hoy salió bien, ¿qué tengo que hacer para que mañana vuelva a
            salir igual?
          </p>
          <p>
            Me haría feliz que mi familia, mis amigos y cualquiera que entre por
            esa puerta piensen en Sorbo cuando quieran explicar lo que es un
            café bien hecho.
          </p>
          <p className="font-semibold text-azul">Joaquín, fundador de Sorbo</p>
        </div>,
      ],
      ["¿Cómo se llama la marca?", "Sorbo. La bajada es «Laboratorio de café»."],
      [
        "¿Qué ofrecemos?",
        "Café de especialidad, desde un latte hasta un filtrado en V60. También hay bebidas frías, matcha, té, limonadas, panadería y opciones dulces y saladas para desayunar o merendar.",
      ],
      [
        "¿Qué significa «especialidad sin careta»?",
        "Podés preguntar por el origen del grano o pedir un café con leche y seguir con tu día. Queremos que en los dos casos tomes algo bien hecho, a un precio que te permita volver seguido.",
      ],
      [
        "¿Qué cuidamos en el laboratorio?",
        "Empezamos por el agua. Cuidamos su calidad y su composición mineral porque cambian lo que se siente en la taza. Elegimos con el mismo cuidado los ingredientes que acompañan al café y trabajamos con recetas precisas para que el resultado se sostenga de un turno al otro.",
      ],
      [
        "¿A quién queremos llegar?",
        "Nuestro público principal son personas de 20 a 40 años que viven, estudian o trabajan en Salta. También queremos que quienes planean un viaje a la ciudad descubran Sorbo antes de llegar y nos hagan un lugar en su recorrido.",
      ],
      [
        "¿Qué queremos construir?",
        "Que Sorbo sea una referencia de calidad en Salta. Si un día abrimos más locales en la ciudad o en otras provincias, queremos que la gente pueda reconocer la misma taza y el mismo trato.",
      ],
      [
        "¿Cuándo y dónde abrimos?",
        <>
          El local ya está abierto en{" "}
          <a className="underline underline-offset-4" href={MAPS_URL}>
            Deán Funes 244, Salta
          </a>
          . Atendemos de lunes a sábados, de 7 a 22 h.
        </>,
      ],
    ],
  },
  {
    id: "identidad",
    titulo: "Identidad visual",
    respuestas: [
      [
        "¿Ya tenemos nombre y logo?",
        "Sí. Tenemos un logotipo propio, un manual de marca y a Sorbito, la figura que observa, prueba y ajusta. Puede aparecer en una pieza gráfica o asomarse en un video en su versión de crochet. En gráfica lo usamos una sola vez por pieza, como máximo.",
      ],
      [
        "¿Qué colores y tipografías usamos?",
        <>
          Predomina el Azul Sorbo. Usamos Archivo para títulos y texto, y Geist
          Mono para datos y fichas.
          <Paleta />
        </>,
      ],
      [
        "¿Qué sensación buscamos?",
        "Cercanía, curiosidad y confianza. Nos tomamos en serio los detalles y nos podemos reír de nosotros mismos. Nos gusta el contraste entre una gráfica sobria y algo bastante absurdo que pasa en la barra.",
      ],
      [
        "¿Qué referencias nos gustan?",
        <div className="space-y-3">
          <p>
            La principal es LifeWear de UNIQLO: hacer bien algo que usás todos
            los días y mantenerlo al alcance de mucha gente.
          </p>
          <p>
            De Blue Bottle nos interesa el cuidado del producto; de % Arabica,
            que se reconoce en cualquier ciudad; de Blank Street, cómo incorpora
            el café a la rutina. También miramos a MUJI por la simpleza, a Apple
            por cómo presenta un producto y a Oatly por el humor.
          </p>
        </div>,
      ],
      [
        "¿Qué respetamos y dónde puede jugar Nido?",
        "Para el logo, Sorbito, los colores y las tipografías seguimos el manual. En fotografía, reels y guiones hay margen para experimentar. Las historias del día a día pueden ser espontáneas, aunque no salgan perfectas.",
      ],
      [
        "¿Qué evitamos?",
        "El beige y el marrón como fórmula de cafetería, las sombras, los degradados y las placas cargadas. Una idea por pieza. Si hay texto y foto, el texto va en una banda aparte.",
      ],
      [
        "¿Con qué fotos contamos?",
        "Tenemos imágenes de producto para delivery, algunas editadas con IA. Para Instagram queremos registrar el local, las preparaciones y al equipo durante una jornada real. Lo que se vea en la foto tiene que coincidir con lo que llega a la mesa.",
      ],
    ],
  },
  {
    id: "instagram",
    titulo: "Instagram",
    respuestas: [
      [
        "¿Ya existe la cuenta?",
        <>
          Sí, es{" "}
          <a
            href="https://www.instagram.com/sorbolabs/"
            className="underline underline-offset-4"
          >
            @sorbolabs
          </a>
          .
        </>,
      ],
      [
        "¿Qué esperamos de Instagram?",
        "Primero, que venga más gente al local. Después, que vuelva. A partir de ahí queremos que se reconozca a Sorbo en Salta y formar una comunidad que acompañe futuras aperturas. El alcance y los seguidores vienen después.",
      ],
      [
        "¿Cómo imaginamos el perfil?",
        "Que en pocos segundos se pueda ver qué pedir, dónde estamos y cuándo abrimos. Dejaríamos la carta, los horarios y cómo llegar a mano en destacadas. En el perfil queremos alternar productos, escenas de barra, personas y pruebas del laboratorio.",
      ],
      [
        "¿Cómo mostramos a quienes vienen a trabajar?",
        "Por Sorbo pasa gente de Salta Dev. Hay buena conexión y enchufes, y se puede venir con la compu. Tenemos ocho mesas: mostremos esa escena cuando ocurra, sin promocionar el local como coworking ni prometer lugar para jornadas largas.",
      ],
      [
        "¿Quién contesta los mensajes?",
        <>
          Queremos que Nido se ocupe de los mensajes y consultas de Instagram.
          Joaquín es el contacto de Sorbo para lo que requiera una decisión del
          local y recibe los correos de{" "}
          <a
            className="underline underline-offset-4 [overflow-wrap:anywhere]"
            href="mailto:contacto@sorbolabs.com"
          >
            contacto@sorbolabs.com
          </a>
          .
        </>,
      ],
    ],
  },
  {
    id: "contenido",
    titulo: "Contenido y guion",
    respuestas: [
      [
        "¿Qué pedir si venís una sola vez?",
        <div className="space-y-4">
          <p>
            <strong>El latte.</strong> Buscamos a propósito una acidez marcada
            en el espresso. Nos gusta cómo se cruza con el dulzor de la leche y
            que, aun con leche, se siga sintiendo el café.
          </p>
          <p>
            <strong>El chipá.</strong> Lo hacemos en Sorbo. Es uno de los
            productos que más elogios recibe en la barra.
          </p>
          <p>
            <strong>La medialuna.</strong> La hace un panadero con el que
            trabajamos. Nos encanta y queremos contar también esa parte de la
            historia.
          </p>
        </div>,
      ],
      [
        "¿Cómo hablamos?",
        "De vos, con frases cortas y sin emojis. Queremos que alguien pueda elegir qué café pedir después de ver un video, aunque sea la primera vez que escucha hablar de especialidad.",
      ],
      [
        "¿Qué podemos filmar en el laboratorio?",
        "Una primera idea para «¿Qué ajustamos hoy?»: preparar el mismo café con dos aguas distintas y contar qué cambia al probarlo. Si algo sale mal, mostrar qué pasó y qué probamos después.",
      ],
      [
        "¿Dónde entra la tecnología?",
        "Joaquín desarrolla Comandera, el software de gestión que usamos en Sorbo y que también usan negocios de otras provincias. Queremos contar cómo resolvemos problemas reales del local. Por ejemplo, seguir un pedido desde que lo tomamos hasta que llega a la mesa y mostrar dónde interviene Comandera. Si probamos algo nuevo, contarlo como prueba.",
      ],
      [
        "¿Humor, tendencias y formatos nuevos?",
        "Sí. Nos gusta el humor seco y a veces absurdo. Por ejemplo, un documental dramático sobre los dos gramos de café que faltan. Si una tendencia nos da una buena idea, la probamos.",
      ],
      [
        "¿Qué lugar ocupa cada tema?",
        <>
          <p>
            Como punto de partida, proponemos esta mezcla. Nido tiene libertad
            para ajustarla según lo que aprenda de la cuenta y de las visitas al
            local.
          </p>
          <ul className="mt-4">
            {mezcla.map(([tema, porcentaje]) => (
              <li
                key={tema}
                className="flex items-baseline justify-between gap-4 border-b border-azul/20 py-2"
              >
                <span>{tema}</span>
                <span className="shrink-0 font-mono text-sm text-azul">
                  {porcentaje}
                </span>
              </li>
            ))}
          </ul>
        </>,
      ],
      [
        "¿Qué queda afuera?",
        "Burlas a clientes o al equipo, críticas a otras cafeterías, testimonios inventados y escenas que se hacen pasar por reales. Tampoco queremos vender como propio lo que hace un proveedor ni usar IA para prometer un producto distinto del que servimos. Solo filmamos a personas con su consentimiento.",
      ],
    ],
  },
  {
    id: "organizacion",
    titulo: "Organización y grabaciones",
    respuestas: [
      [
        "¿Quién coordina y aprueba?",
        "Joaquín es el contacto de Nido. Al principio revisamos juntos el calendario y las primeras piezas antes de publicar. A medida que encontremos el tono, la idea es pasar a una aprobación general del calendario y dejar la ejecución en manos de Nido.",
      ],
      [
        "Joaquín, ¿querés aparecer en cámara?",
        "Sí. Todavía no tengo la costumbre, así que les pedí que insistan y me incluyan en el plan de rodaje. Me animo a entrevistas, voz en off, humor, escenas de mi día y a hablar directo a cámara. Si conozco el tema, lo explico. Si no, prefiero preguntar y escuchar.",
      ],
      [
        "¿Quién más puede participar?",
        "Somos cuatro: Joaquín, su pareja y dos compañeras que se turnan en la barra, una a la mañana y otra a la tarde. Las dos pueden aparecer. Preparan, atienden, sirven y cobran. Queremos que se conozca al equipo sin depender de una sola cara.",
      ],
      [
        "¿Usamos guiones?",
        "Sí. Podemos preparar diálogos, una guía de tomas o una pregunta por video. Para hablar de café, mejor mostrar lo que hacemos en la práctica y verificar los detalles técnicos antes de explicarlos.",
      ],
      [
        "¿Qué días y horarios sirven?",
        "Nido propone las fechas y los horarios con anticipación y Joaquín los confirma según el movimiento del local. No fijamos un día ni una franja de exclusión. Como base, jornadas de dos a tres horas, más capturas espontáneas sin interrumpir la atención.",
      ],
      [
        "¿Cómo manejamos las promociones?",
        "Preferimos trabajar sin descuentos. Nos interesan más la fidelización, los combos, las colaboraciones, los eventos y las ediciones limitadas. Si Nido ve una oportunidad puntual, la evaluamos juntos.",
      ],
      [
        "¿Qué hay en agenda?",
        <div className="space-y-4">
          <p>
            <strong>Enero y febrero de 2027.</strong> Ferias con la barra móvil
            de Sorbo. En febrero también tenemos Speak Chill. Coordinamos las
            fechas exactas antes de comunicarlas.
          </p>
          <p>
            <strong>Por explorar.</strong> Encuentros Sunset con DJ al
            atardecer, sesiones abiertas al público, acciones con Salta Dev,
            colaboraciones locales y ediciones de temporada.
          </p>
          <p>
            <strong>Para seguir de cerca.</strong> La campaña de Jujuy, las
            novedades de Comandera y los productos de Sorbito. Queremos que Nido
            proponga acciones y organice la comunicación del calendario,
            distinguiendo las ideas de las fechas confirmadas.
          </p>
        </div>,
      ],
    ],
  },
];

export function Nido() {
  return (
    <main className="min-h-dvh bg-nieve font-sans text-azul">
      <header
        id="inicio"
        className="bg-azul px-[9vw] pt-[6vh] text-nieve print:bg-nieve print:text-azul"
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-current/40 pb-4 text-xs font-semibold uppercase tracking-[0.16em] sm:text-sm">
          <span>Sorbo</span>
          <span>Nido Estudio Creativo</span>
        </div>
        <div className="flex flex-col items-start justify-between gap-6 pt-[clamp(3rem,6vw,6rem)] sm:flex-row sm:items-end">
          <div className="sm:pb-[5vw]">
            <h1 className="text-[clamp(1.6rem,9vw,6rem)] font-bold uppercase leading-[0.98] sm:text-[min(6.8vw,7rem)]">
              Especialidad
              <br />
              sin careta.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed sm:text-xl">
              Queremos que en Salta tomar café de especialidad sea algo de todos
              los días.
            </p>
          </div>
          <Sorbito className="w-[32vw] self-end sm:w-[min(26vw,25rem)] sm:shrink-0" />
        </div>
      </header>
      <div className="px-[9vw]">
        <div
          id="indice"
          className="grid gap-6 py-10 md:grid-cols-[2fr_3fr] md:gap-12 md:py-14"
        >
          <div>
            <h2 className="text-2xl font-bold uppercase leading-tight sm:text-3xl">
              Brief creativo
            </h2>
            <p className="mt-3 font-mono text-[13px] uppercase tracking-[0.12em]">
              Instagram · Cuestionario inicial
            </p>
          </div>
          <nav aria-label="Índice del brief">
            {secciones.map(({ id, titulo }, i) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex items-baseline gap-5 border-b border-azul/30 py-3 text-base font-medium hover:underline sm:text-lg"
              >
                <span className="font-mono text-[13px]">0{i + 1}</span>
                {titulo}
              </a>
            ))}
          </nav>
        </div>
        {secciones.map(({ id, titulo, respuestas }, i) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-titulo`}
            className="grid items-start gap-8 border-t border-azul/40 py-12 md:grid-cols-[2fr_3fr] md:gap-12 md:py-16"
          >
            <div className="md:sticky md:top-10 print:static">
              <p className="font-mono text-[13px] uppercase tracking-[0.12em]">
                0{i + 1}
              </p>
              <h2
                id={`${id}-titulo`}
                className="mt-3 break-words text-2xl font-bold uppercase leading-[1.02] lg:text-4xl"
              >
                {titulo}
              </h2>
              <a
                href="#indice"
                className="mt-5 inline-block text-sm underline underline-offset-4 print:hidden"
              >
                Volver al índice
              </a>
            </div>
            <dl className="max-w-[66ch] space-y-8">
              {respuestas.map(([q, a]) => (
                <div key={q} className="break-inside-avoid">
                  <dt className="text-lg font-bold leading-tight sm:text-xl">
                    {q}
                  </dt>
                  <dd className="mt-2 text-base leading-relaxed text-noche lg:text-lg">
                    {a}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <footer className="border-t border-azul/40 py-8">
          <a href="#inicio" className="underline underline-offset-4">
            Volver al inicio
          </a>
        </footer>
      </div>
    </main>
  );
}
