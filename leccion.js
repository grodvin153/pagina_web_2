/* leccion.js - Práctica 2: Landing Page de Evento (Nivel Intermedio) */

const LECCION = {
    titulo: "Práctica 2: Proyecto 'Tech Summit 2025'",
    pasos: [
        // ==========================================
        // DÍA 1: ESTRUCTURA Y CONTENIDO MULTIMEDIA
        // ==========================================

        {
            titulo: "1. Arquitectura Semántica (El esqueleto)",
            archivo: "evento.html",
            explicacion: `
                <p>Bienvenido al <strong>Día 1</strong>. Vamos a crear la página oficial de un evento tecnológico.</p>
                <p>Olvídate de los <code>div</code> por ahora. Vamos a usar etiquetas que describen el contenido.</p>
                <p>Crea el archivo <code>evento.html</code> y monta esta estructura. Fíjate que usamos <code>header</code> (cabecera), <code>main</code> (contenido) y <code>footer</code> (pie).</p>
                <div class="nota-profe">
                    <strong>Navegación interna:</strong> Los enlaces con <code>#</code> sirven para saltar a secciones de la misma página (anclas).
                </div>
            `,
            codigo: `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Tech Summit 2025</title>
</head>
<body>

    <header>
        <h1>🚀 Tech Summit 2025</h1>
        <nav>
            <a href="#info">Información</a> |
            <a href="#agenda">Agenda</a> |
            <a href="#registro">Inscripción</a>
        </nav>
    </header>

    <main>
        </main>

    <footer>
        <p>© 2025 Tech Summit Corp.</p>
    </footer>

</body>
</html>`,
            interaccion: {
                tipo: "checkpoint",
                pregunta: "¿Has creado la estructura base?",
                boton: "Estructura lista",
                feedback: "Bien. Esa barra de navegación será útil cuando la página crezca."
            }
        },
        {
            titulo: "2. La Sección 'Hero' y Secciones",
            archivo: "evento.html",
            explicacion: `
                <p>Dentro del <code>main</code>, vamos a dividir el contenido en <strong>Secciones</strong> (<code>&lt;section&gt;</code>). Cada sección debe tener un ID para que el menú funcione.</p>
                <p>La primera sección es la "Hero" (la bienvenida). Vamos a usar una etiqueta poco conocida: <code>&lt;hr&gt;</code> para crear una línea divisoria temática.</p>
            `,
            codigo: `<main>
    <section id="info">
        <h2>El evento del año</h2>
        <p>Descubre las últimas tendencias en IA y Desarrollo Web.</p>
        <img src="https://placehold.co/600x200" alt="Banner del evento">
        <hr> </section>
</main>`,
            interaccion: {
                tipo: "quiz",
                pregunta: "¿Para qué sirve el atributo id='info' en la sección?",
                opciones: ["Para darle color azul", "Para que el enlace <a href='#info'> del menú sepa dónde saltar", "Es obligatorio en todas las etiquetas"],
                correcta: 1,
                mensaje_ok: "Exacto. Es el destino del ancla."
            }
        },
        {
            titulo: "3. Multimedia: Video Promocional",
            archivo: "evento.html",
            explicacion: `
                <p>Una web moderna necesita vídeo. Vamos a usar la etiqueta <code>&lt;iframe&gt;</code> para incrustar un vídeo de YouTube.</p>
                <p>El iframe es una "ventana" a otra web. Los atributos <code>width</code> y <code>height</code> definen el tamaño de esa ventana.</p>
                <p>Añádelo dentro de la sección <code>#info</code>, debajo de la imagen.</p>
            `,
            codigo: `<h3>Video Teaser</h3>
<iframe
    width="560"
    height="315"
    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
    title="Video del evento"
    style="border:0"
    allowfullscreen>
</iframe>`,
            interaccion: {
                tipo: "checkpoint",
                pregunta: "Guarda y mira la web. ¿Puedes reproducir el vídeo?",
                boton: "Sí, funciona",
                feedback: "¡Perfecto! Has incrustado contenido externo."
            }
        },
        {
            titulo: "4. Listas de Definición (HTML desconocido)",
            archivo: "evento.html",
            explicacion: `
                <p>Todos conocen <code>ul</code> y <code>ol</code>, pero para un evento necesitamos un glosario o datos pareados.</p>
                <p>Para eso existe <code>&lt;dl&gt;</code> (Definition List):</p>
                <ul>
                    <li><code>dt</code>: Término (ej: "Lugar").</li>
                    <li><code>dd</code>: Descripción (ej: "Madrid").</li>
                </ul>
                <p>Añade esto al final de la sección Info.</p>
            `,
            codigo: `<h3>Datos Clave</h3>
<dl>
    <dt>📍 Ubicación</dt>
    <dd>Palacio de Congresos, Madrid.</dd>

    <dt>📅 Fecha</dt>
    <dd>15 de Octubre, 2025.</dd>
</dl>`,
            interaccion: {
                tipo: "quiz",
                pregunta: "¿Por qué usar <dl> en lugar de un párrafo normal?",
                opciones: ["Se ve más bonito", "Estructuralmente vincula el término con su definición para lectores de pantalla", "Ocupa menos espacio"],
                correcta: 1,
                mensaje_ok: "La semántica siempre gana. Ayuda a Google y a la accesibilidad."
            }
        },
        {
            titulo: "5. Tablas Complejas: La Agenda",
            archivo: "evento.html",
            explicacion: `
                <p>Llegamos a la sección <strong>Agenda</strong>. Crea una nueva <code>&lt;section id="agenda"&gt;</code>.</p>
                <p>Vamos a hacer una tabla con cabecera (<code>thead</code>) y cuerpo (<code>tbody</code>).</p>
                <div class="nota-profe">Usaremos <code>border="1"</code> solo para verla bien, luego CSS lo haría mejor.</div>
            `,
            codigo: `<section id="agenda">
    <h2>Agenda del Día</h2>
    <table border="1" width="100%">
        <thead>
            <tr>
                <th>Hora</th>
                <th>Charla</th>
                <th>Sala</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>09:00</td>
                <td>Keynote de Apertura</td>
                <td>Auditorio A</td>
            </tr>
            <tr>
                <td>11:00</td>
                <td>Inteligencia Artificial</td>
                <td>Sala Beta</td>
            </tr>
        </tbody>
    </table>
</section>`,
            interaccion: {
                tipo: "checkpoint",
                pregunta: "¿Se distinguen las negritas de la cabecera (th) del texto normal (td)?",
                boton: "Sí, se ve la diferencia",
                feedback: "Bien. <th> centra y pone negrita por defecto."
            }
        },
        {
            titulo: "6. Reto de Tablas: Rowspan",
            archivo: "evento.html",
            explicacion: `
                <p>Aquí viene lo difícil. A las 14:00 hay "Comida" para todos. Queremos que esa celda ocupe las columnas de "Charla" y "Sala" juntas.</p>
                <p>Usamos el atributo <code>colspan</code> (column span - expandir columnas).</p>
                <p>Añade esta fila a tu <code>tbody</code>:</p>
            `,
            codigo: `<tr>
    <td>14:00</td>
    <td colspan="2" align="center">🥘 PAUSA PARA COMIDA (Buffet libre)</td>
</tr>`,
            interaccion: {
                tipo: "quiz",
                pregunta: "Si la tabla tiene 3 columnas originales y el td tiene colspan='2', ¿cuántas celdas td necesito en esa fila?",
                opciones: ["3 celdas", "2 celdas (1 normal + 1 doble)", "1 celda"],
                correcta: 1,
                mensaje_ok: "Matemáticas simples: 1 + 2 = 3 columnas totales."
            }
        },
        {
            titulo: "7. Interactividad Nativa: Details & Summary",
            archivo: "evento.html",
            explicacion: `
                <p>¿Has visto esas preguntas frecuentes que se despliegan al hacer click? Mucha gente usa Javascript para eso, ¡pero HTML5 lo hace nativo!</p>
                <p>Se llama <code>&lt;details&gt;</code>. Lo que pongas en <code>&lt;summary&gt;</code> será el título visible.</p>
                <p>Añade esto después de la tabla:</p>
            `,
            codigo: `<h3>Preguntas Frecuentes (FAQ)</h3>

<details>
    <summary>¿El evento es gratuito?</summary>
    <p>No, pero tenemos becas para estudiantes.</p>
</details>

<details>
    <summary>¿Hay código de vestimenta?</summary>
    <p>Ven como quieras, somos programadores 🤓.</p>
</details>`,
            interaccion: {
                tipo: "checkpoint",
                pregunta: "Haz click en las preguntas. ¿Se abren y cierran solas?",
                boton: "¡Sí, es magia!",
                feedback: "No es magia, es HTML estándar. ¡Mucha gente no sabe que esto existe!"
            }
        },
        {
            titulo: "8. Citas y Figuras",
            archivo: "evento.html",
            explicacion: `
                <p>Vamos a poner un testimonio de un asistente del año pasado.</p>
                <p>La forma semántica correcta de poner una imagen con pie de foto o una cita es usar <code>&lt;figure&gt;</code>, <code>&lt;blockquote&gt;</code> y <code>&lt;figcaption&gt;</code>.</p>
            `,
            codigo: `<figure>
    <blockquote cite="https://twitter.com/usuario">
        "El mejor evento de mi vida. Aprendí más en un día que en un año de carrera."
    </blockquote>
    <figcaption>— Ana García, Desarrolladora Full Stack</figcaption>
</figure>`,
            interaccion: {
                tipo: "quiz",
                pregunta: "¿Qué diferencia hay entre <figcaption> y un <p> normal?",
                opciones: ["Ninguna visualmente", "Figcaption vincula semánticamente el texto con el contenido de la figura (imagen o cita)", "El color es gris"],
                correcta: 1,
                mensaje_ok: "Exacto. Ayuda a los motores de búsqueda a entender que ese texto pertenece a esa cita."
            }
        },
        {
            titulo: "9. Revisión del Día 1",
            archivo: "evento.html",
            explicacion: `
                <p>Hemos avanzado mucho. Tienes una web informativa con:</p>
                <ul>
                    <li>Navegación por anclas.</li>
                    <li>Vídeo incrustado.</li>
                    <li>Listas de definición.</li>
                    <li>Tablas con fusión de celdas.</li>
                    <li>Acordeones interactivos.</li>
                </ul>
                <p>Antes de pasar al Día 2 (Formularios complejos), asegúrate de que tu código está limpio e indentado.</p>
            `,
            codigo: `</section>`,
            interaccion: {
                tipo: "checkpoint",
                pregunta: "¿Todo listo para empezar con la sección de Registro?",
                boton: "Sí, código limpio",
                feedback: "¡Descansa! Mañana atacaremos los formularios avanzados."
            }
        },

        // ==========================================
        // DÍA 2: FORMULARIOS Y DATOS
        // ==========================================

        {
            titulo: "10. Día 2: Preparando el Formulario",
            archivo: "evento.html",
            explicacion: `
                <p>¡Hola de nuevo! Hoy vamos a crear la sección de <strong>Registro</strong>. Será un formulario profesional.</p>
                <p>Crea la nueva sección <code>#registro</code> y la etiqueta <code>form</code>.</p>
                <p>Usaremos <code>method="post"</code> (método seguro para enviar datos, aunque aquí sea simulado).</p>
            `,
            codigo: `<hr>
<section id="registro">
    <h2>📝 Inscríbete ahora</h2>

    <form action="#" method="post">
        </form>
</section>`,
            interaccion: {
                tipo: "checkpoint",
                pregunta: "¿Sección creada?",
                boton: "Lista",
                feedback: "Al lío. Vamos a agrupar los datos."
            }
        },
        {
            titulo: "11. Fieldset y Legend (Agrupación)",
            archivo: "evento.html",
            explicacion: `
                <p>Los formularios largos asustan. Lo profesional es agrupar preguntas relacionadas.</p>
                <p>Para eso usamos:</p>
                <ul>
                    <li><code>fieldset</code>: Dibuja una caja alrededor del grupo.</li>
                    <li><code>legend</code>: El título incrustado en el borde de esa caja.</li>
                </ul>
                <p>Pon esto DENTRO del form:</p>
            `,
            codigo: `<fieldset>
    <legend>Datos Personales</legend>

    </fieldset>`,
            interaccion: {
                tipo: "quiz",
                pregunta: "¿Para qué sirve el <legend>?",
                opciones: ["Es una leyenda urbana", "Pone un título al grupo de campos (fieldset)", "Hace el texto en negrita"],
                correcta: 1,
                mensaje_ok: "Queda muy elegante visualmente y es excelente para la accesibilidad."
            }
        },
        {
            titulo: "12. Inputs Básicos y Autofocus",
            archivo: "evento.html",
            explicacion: `
                <p>Vamos a pedir Nombre y Email. Usaremos el atributo <code>autofocus</code> en el nombre para que, al cargar la página, el cursor vaya allí directo (útil si la página fuera solo de login, aquí úsalo con precaución).</p>
            `,
            codigo: `    <label for="nombre">Nombre Completo:</label>
    <input type="text" id="nombre" name="nombre" required placeholder="Tu nombre">
    <br><br>

    <label for="email">Email Corporativo:</label>
    <input type="email" id="email" name="email" required>
    <br><br>`,
            interaccion: {
                tipo: "checkpoint",
                pregunta: "Fíjate en el 'placeholder'. ¿Es el texto gris que desaparece al escribir?",
                boton: "Sí, es ese",
                feedback: "Correcto. Es una pista para el usuario, no una etiqueta."
            }
        },
        {
            titulo: "13. Input de Teléfono y Patrones",
            archivo: "evento.html",
            explicacion: `
                <p>El input <code>tel</code> permite sacar el teclado numérico en móviles.</p>
                <p>Pero lo potente es el atributo <code>pattern</code>. Podemos usar expresiones regulares para obligar a un formato.</p>
                <div class="nota-profe">El patrón <code>[0-9]{9}</code> significa: "Solo números del 0 al 9, y exactamente 9 veces".</div>
            `,
            codigo: `    <label for="movil">Móvil (9 dígitos):</label>
    <input type="tel" id="movil" name="movil" pattern="[0-9]{9}" title="Debe contener 9 números">
    <br><br>`,
            interaccion: {
                tipo: "quiz",
                pregunta: "Si intentas enviar 'patata' en el campo móvil, ¿qué pasa?",
                opciones: ["Se envía", "El navegador muestra un error basado en el 'title'", "Se borra el texto"],
                correcta: 1,
                mensaje_ok: "El navegador valida el patrón antes de enviar. ¡Seguridad gratis!"
            }
        },
        {
            titulo: "14. Selección Única (Select y Option)",
            archivo: "evento.html",
            explicacion: `
                <p>Salimos del primer fieldset y creamos otro para "Preferencias".</p>
                <p>Vamos a crear un menú desplegable para elegir el Taller.</p>
                <p>Usa <code>disabled selected</code> en la primera opción para que sea un título no elegible.</p>
            `,
            codigo: `</fieldset> <fieldset>
    <legend>Preferencias del Evento</legend>

    <label for="taller">Elige un taller:</label>
    <select id="taller" name="taller">
        <option value="" disabled selected>-- Selecciona una opción --</option>
        <option value="html">HTML Avanzado</option>
        <option value="css">CSS Grid</option>
        <option value="js">JavaScript Moderno</option>
    </select>
    <br><br>`,
            interaccion: {
                tipo: "checkpoint",
                pregunta: "Intenta seleccionar la opción '-- Selecciona --'. ¿Puedes?",
                boton: "No, no me deja",
                feedback: "Correcto. Así obligamos al usuario a tomar una decisión real."
            }
        },
        {
            titulo: "15. Radio Buttons (La trampa del 'name')",
            archivo: "evento.html",
            explicacion: `
                <p>Queremos preguntar el nivel de experiencia: Junior, Mid o Senior.</p>
                <p>Recuerda: Para que sean excluyentes (solo uno), deben compartir el atributo <code>name</code>.</p>
            `,
            codigo: `    <p>Nivel de experiencia:</p>

    <input type="radio" id="jr" name="nivel" value="junior">
    <label for="jr">Junior</label>

    <input type="radio" id="mid" name="nivel" value="mid" checked>
    <label for="mid">Mid-Level</label>

    <input type="radio" id="sr" name="nivel" value="senior">
    <label for="sr">Senior</label>
    <br><br>`,
            interaccion: {
                tipo: "quiz",
                pregunta: "¿Qué hace el atributo 'checked' en Mid-Level?",
                opciones: ["Verifica la ortografía", "Lo marca por defecto al cargar la página", "Lo bloquea"],
                correcta: 1,
                mensaje_ok: "Útil para opciones que son las más comunes."
            }
        },
        {
            titulo: "16. Checkboxes y Fecha",
            archivo: "evento.html",
            explicacion: `
                <p>Ahora vamos a usar checkboxes (selección múltiple) para la dieta.</p>
                <p>Y un input de fecha <code>date</code> para saber cuándo llegarán.</p>
            `,
            codigo: `    <p>Restricciones alimentarias:</p>
    <input type="checkbox" id="vegan" name="dieta" value="vegano">
    <label for="vegan">Vegano</label>

    <input type="checkbox" id="gluten" name="dieta" value="gluten">
    <label for="gluten">Sin Gluten</label>
    <br><br>

    <label for="llegada">Fecha de llegada:</label>
    <input type="date" id="llegada" name="llegada" min="2025-10-14" max="2025-10-15">
</fieldset>`,
            interaccion: {
                tipo: "checkpoint",
                pregunta: "Prueba el calendario. ¿Te deja elegir el año 2020?",
                boton: "No, está restringido",
                feedback: "Gracias a los atributos min y max. ¡Control total!"
            }
        },
        {
            titulo: "17. Inputs Avanzados: Color y Rango",
            archivo: "evento.html",
            explicacion: `
                <p>HTML5 trajo inputs muy divertidos. Vamos a personalizar la tarjeta de identificación (Badge).</p>
                <ul>
                    <li><code>color</code>: Abre un selector de color.</li>
                    <li><code>range</code>: Un deslizador (slider).</li>
                </ul>
            `,
            codigo: `<fieldset>
    <legend>Personaliza tu Badge</legend>

    <label for="color">Color favorito:</label>
    <input type="color" id="color" name="color_badge" value="#ff0000">
    <br><br>

    <label for="felicidad">Nivel de entusiasmo (1-10):</label>
    <input type="range" id="felicidad" name="entusiasmo" min="1" max="10">
</fieldset>`,
            interaccion: {
                tipo: "checkpoint",
                pregunta: "Juega con el slider y el color. ¿Funciona?",
                boton: "Sí, es interactivo",
                feedback: "Son controles nativos del sistema operativo. Se ven diferente en Móvil y PC."
            }
        },
        {
            titulo: "18. Datalist (El híbrido Select-Text)",
            archivo: "evento.html",
            explicacion: `
                <p>Imagina que quieres sugerir países, pero dejar que escriban uno si no está. Eso no lo hace el <code>select</code>.</p>
                <p>Para eso existe <code>&lt;datalist&gt;</code>. Se vincula al input usando el atributo <code>list</code>.</p>
            `,
            codigo: `<p>
    <label for="pais">País de origen:</label>
    <input list="paises" id="pais" name="pais">

    <datalist id="paises">
        <option value="España">
        <option value="México">
        <option value="Argentina">
        <option value="Colombia">
    </datalist>
</p>`,
            interaccion: {
                tipo: "quiz",
                pregunta: "¿Qué pasa si escribo 'Francia' en el input?",
                opciones: ["Da error", "Lo acepta perfectamente", "Se borra"],
                correcta: 1,
                mensaje_ok: "Esa es la magia. Sugiere, pero no obliga. Es un input de texto con ayuda."
            }
        },
        {
            titulo: "19. Textarea y Botones Finales",
            archivo: "evento.html",
            explicacion: `
                <p>Ya casi estamos. Añadimos un campo de comentarios libres y los botones de acción.</p>
                <p>El botón <code>reset</code> es peligroso (borra todo), pero es bueno conocerlo.</p>
            `,
            codigo: `<p>
    <label for="comentarios">Comentarios extra:</label><br>
    <textarea id="comentarios" name="comentarios" rows="4" cols="50" placeholder="Escribe aquí..."></textarea>
</p>

<button type="submit">¡Inscribirme!</button>
<button type="reset">Borrar todo</button>

</form> `,
            interaccion: {
                tipo: "checkpoint",
                pregunta: "Escribe algo y pulsa 'Borrar todo'. ¿Se limpia?",
                boton: "Sí, funciona",
                feedback: "Ten cuidado con este botón en la vida real, ¡frustra mucho a los usuarios si lo pulsan por error!"
            }
        },
        {
            titulo: "20. Cierre y Validación Final",
            archivo: "evento.html",
            explicacion: `
                <p>¡Has completado el curso intensivo de HTML5!</p>
                <p>Tienes una Landing Page con:</p>
                <ul>
                    <li>Estructura semántica (Header, Section, Footer).</li>
                    <li>Navegación interna.</li>
                    <li>Multimedia y Tablas complejas.</li>
                    <li>Un formulario profesional con validaciones.</li>
                </ul>
                <p>Tu archivo HTML debería tener más de 100 líneas de código profesional.</p>
            `,
            codigo: ``,
            interaccion: {
                tipo: "checkpoint",
                pregunta: "¿Te sientes capaz de crear un formulario de registro tú solo?",
                boton: "¡Sí, estoy listo!",
                feedback: "¡Enhorabuena! Has superado la práctica intermedia."
            }
        }
    ]
};
