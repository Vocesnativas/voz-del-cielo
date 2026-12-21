/* =========================================================
   VOZ DEL CIELO EN TIEMPOS DIFÍCILES
   FUNCIONES PRINCIPALES
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       VERSÍCULOS DEL DÍA
    ===================================================== */

    const versiculos = [
        {
            texto: "Tu palabra es una lámpara a mis pies, y una luz en mi camino.",
            referencia: "Salmo 119:105"
        },

        {
            texto: "Todo lo puedo en Cristo que me fortalece.",
            referencia: "Filipenses 4:13"
        },

        {
            texto: "El Señor es mi pastor; nada me faltará.",
            referencia: "Salmo 23:1"
        },

        {
            texto: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios.",
            referencia: "Isaías 41:10"
        },

        {
            texto: "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.",
            referencia: "Mateo 11:28"
        },

        {
            texto: "Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia.",
            referencia: "Proverbios 3:5"
        },

        {
            texto: "Jehová es mi luz y mi salvación; ¿de quién temeré?",
            referencia: "Salmo 27:1"
        },

        {
            texto: "Dios es nuestro amparo y nuestra fuerza, nuestra ayuda segura en momentos de angustia.",
            referencia: "Salmo 46:1"
        },

        {
            texto: "Echa sobre Jehová tu carga, y él te sustentará.",
            referencia: "Salmo 55:22"
        },

        {
            texto: "El Señor te bendiga y te guarde.",
            referencia: "Números 6:24"
        }
    ];


    /* =====================================================
       ELEMENTOS DEL VERSÍCULO
    ===================================================== */

    const boton = document.getElementById("nuevo-versiculo");
    const texto = document.getElementById("texto-versiculo");
    const referencia = document.getElementById("referencia-versiculo");


    /* =====================================================
       CAMBIAR VERSÍCULO
    ===================================================== */

    if (boton && texto && referencia) {

        let versiculoActual = 0;

        boton.addEventListener("click", function () {

            let nuevoNumero;

            do {
                nuevoNumero = Math.floor(
                    Math.random() * versiculos.length
                );
            } while (
                nuevoNumero === versiculoActual &&
                versiculos.length > 1
            );

            versiculoActual = nuevoNumero;

            texto.textContent =
                "“" + versiculos[nuevoNumero].texto + "”";

            referencia.textContent =
                versiculos[nuevoNumero].referencia;

        });
    }


    /* =====================================================
       MENSAJE DE CONFIRMACIÓN
       AL HACER CLIC EN "QUIERO APOYAR"
    ===================================================== */

    const botonDonacion =
        document.querySelector(".btn-donacion");

    if (botonDonacion) {

        botonDonacion.addEventListener("click", function (evento) {

            evento.preventDefault();

            alert(
                "Gracias por querer apoyar Voz del Cielo. " +
                "Próximamente encontrarás aquí las opciones de donación."
            );

        });
    }


    /* ESTUDIO BÍBLICO INTERACTIVO */
    const contenidosEstudio = {
        personajes: {
            titulo: "👥 Personajes bíblicos: David",
            descripcion: "David fue pastor, músico y rey de Israel. Su historia muestra valor, confianza en Dios y también la importancia de reconocer los errores.",
            lectura: "Lectura sugerida: 1 Samuel 17. Observa cómo David afrontó un desafío que parecía más grande que sus fuerzas.",
            pregunta: "Para reflexionar: ¿Qué cualidad de David puedes practicar cuando enfrentas una dificultad?"
        },
        temas: {
            titulo: "🔎 Tema bíblico: la esperanza",
            descripcion: "La esperanza cristiana invita a mirar el futuro con confianza, sin negar las dificultades y buscando apoyo, sabiduría y fortaleza.",
            lectura: "Lectura sugerida: Romanos 12:12. Piensa en la relación entre esperanza, paciencia y oración.",
            pregunta: "Para reflexionar: ¿Qué te ayuda a conservar la esperanza en un momento complicado?"
        },
        libros: {
            titulo: "📜 Libros de la Biblia: Salmos",
            descripcion: "El libro de los Salmos reúne oraciones, cantos y poemas que expresan gratitud, alegría, preguntas y confianza en Dios.",
            lectura: "Lectura sugerida: Salmo 23. Identifica las imágenes que utiliza el salmista para hablar del cuidado y la guía de Dios.",
            pregunta: "Para reflexionar: ¿Qué frase del salmo te deja una enseñanza?"
        },
        preguntas: {
            titulo: "💡 Reflexiona y aprende",
            descripcion: "Comprender un texto bíblico implica leer con atención, reconocer su mensaje y pensar cómo aplicarlo con respeto y responsabilidad.",
            lectura: "Actividad: lee Mateo 5:9. Escribe con tus propias palabras qué significa trabajar por la paz.",
            pregunta: "Para reflexionar: ¿Qué acción concreta puede ayudar a resolver un desacuerdo sin lastimar a nadie?"
        }
    };

    document.querySelectorAll("[data-estudio]").forEach(function (enlace) {
        enlace.addEventListener("click", function () {
            const contenido = contenidosEstudio[enlace.dataset.estudio];
            if (!contenido) return;
            document.getElementById("estudio-titulo").textContent = contenido.titulo;
            document.getElementById("estudio-descripcion").textContent = contenido.descripcion;
            document.getElementById("estudio-lectura").textContent = contenido.lectura;
            document.getElementById("estudio-pregunta").textContent = contenido.pregunta;
        });
    });


    /* BIBLIOTECA INTERACTIVA DE ENSEÑANZAS */
    const ensenanzas = {
        amor: { titulo: "❤️ El amor", descripcion: "El amor se expresa con respeto, paciencia, escucha y acciones que buscan el bien de los demás. Amar también implica reconocer la dignidad de cada persona.", lectura: "Lectura bíblica sugerida: 1 Corintios 13:4-7 y Juan 13:34-35.", accion: "Actividad: realiza hoy una acción concreta de bondad y escribe cómo pudo ayudar a otra persona." },
        perdon: { titulo: "🤝 El perdón", descripcion: "Perdonar puede ayudar a sanar una relación, pero no significa justificar el daño ni permitir que continúe. También es válido establecer límites y pedir ayuda cuando sea necesario.", lectura: "Lectura bíblica sugerida: Efesios 4:31-32 y Mateo 18:21-22.", accion: "Actividad: piensa qué palabras respetuosas podrían ayudar a reparar un desacuerdo." },
        fe: { titulo: "🌱 La fe", descripcion: "La fe invita a confiar, actuar con esperanza y mantener la búsqueda del bien aun cuando no conocemos todas las respuestas. Se fortalece con la reflexión, la oración y las buenas acciones.", lectura: "Lectura bíblica sugerida: Hebreos 11:1 y Santiago 2:17.", accion: "Actividad: identifica una dificultad y escribe un paso responsable que puedas dar para afrontarla." },
        paz: { titulo: "🕊️ La paz", descripcion: "Construir paz requiere escuchar, dialogar, respetar las diferencias y buscar soluciones justas. La paz no consiste en guardar silencio ante una injusticia, sino en afrontarla sin violencia.", lectura: "Lectura bíblica sugerida: Mateo 5:9 y Romanos 12:18.", accion: "Actividad: propón una manera de resolver un desacuerdo mediante el diálogo y el respeto." },
        familia: { titulo: "🏡 La familia", descripcion: "La convivencia familiar se fortalece cuando sus integrantes se escuchan, colaboran, expresan afecto y acuerdan responsabilidades. Cada persona merece respeto y protección.", lectura: "Lectura bíblica sugerida: Colosenses 3:12-14 y Efesios 6:1-4.", accion: "Actividad: acuerden una tarea compartida o un momento para conversar sin distracciones." },
        valores: { titulo: "✨ Los valores", descripcion: "La honestidad, la responsabilidad, la solidaridad y el servicio se demuestran en decisiones diarias: decir la verdad, cumplir compromisos y ayudar sin humillar.", lectura: "Lectura bíblica sugerida: Miqueas 6:8 y Gálatas 5:22-23.", accion: "Actividad: escoge uno de estos valores y escribe cómo lo pondrás en práctica esta semana." }
    };

    document.querySelectorAll("[data-ensenanza]").forEach(function (enlace) {
        enlace.addEventListener("click", function () {
            const tema = ensenanzas[enlace.dataset.ensenanza];
            if (!tema) return;
            document.getElementById("ensenanza-titulo").textContent = tema.titulo;
            document.getElementById("ensenanza-descripcion").textContent = tema.descripcion;
            document.getElementById("ensenanza-lectura").textContent = tema.lectura;
            document.getElementById("ensenanza-accion").textContent = tema.accion;
        });
    });
});
