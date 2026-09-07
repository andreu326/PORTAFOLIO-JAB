/* ------------------------------------------------------------------
   BITÁCORA · CONTENIDO
   Acá vive el texto y nada más. El motor que lo pagina y lo dibuja está
   en index.html; separarlos permite que agregar una semana sea escribir,
   no programar. Para sumar la semana 2, copia el bloque de la semana 1 y
   reemplaza el texto: todo lo demás se recalcula solo.

   Campos de cada día:
     fecha, titulo   lo que va en el encabezado de la página
     lugar, actores  para las fichas y el mapa de actores
     resumen         dos o tres líneas: es lo que se lee en el índice
     hitos           lo concreto que pasó o se produjo ese día
     aprendizaje     la lectura profesional del día, para el cierre de ficha
     parrafos        el texto íntegro, tal como lo escribiste

   Del original sólo se corrigieron erratas evidentes: "educación popula" por
   "popular", una conjunción suelta al final de una frase, y un punto que
   faltaba. Nada de contenido.

   FECHAS. El archivo original traía las tres primeras semanas en septiembre,
   pero los días de la semana no calzaban y la cuarta quedaba antes que la
   primera. Corren en AGOSTO: 11/08 es martes, 13/08 jueves, 14/08 viernes y
   15/08 sábado —que es cuando el borrador dice que fue el evento de Graneros—,
   y la cuarta semana cae en septiembre, tal como estaba dictada. Con eso se
   resuelve además la duplicación que había entre el segundo y el tercer día.

   OJO con una cosa heredada del archivo original:
   - el tercer día venía dos veces, en borrador de dictado y ya redactado.
     Se usa el redactado; el borrador se conserva abajo en BORRADORES para
     que no se pierda nada.
------------------------------------------------------------------ */

const BITACORA = {
  /* ------------------------------------------------------------------
     Los momentos. La bitácora no es un cuaderno único: es un cuaderno por
     momento de la práctica, y cada uno se abre cuando llega. Los que
     todavía no llegan se ven en la repisa, cerrados y con candado, porque
     mostrar lo que falta también es parte de contar un proceso.

     `semanas` dice qué semanas entran en cada momento. Para abrir el
     momento 2 basta con escribir sus semanas en la lista de abajo y
     cambiar su estado a "abierto".

     Los títulos de los momentos 2 y 3 son provisionales: cámbialos por los
     que use tu planificación real.
  ------------------------------------------------------------------ */
  momentos: [
    { n:1, titulo:"Inserción y diagnóstico",
      bajada:"Conocer la institución, entrar al proyecto y leer el territorio",
      estado:"abierto", semanas:[1, 2, 3, 4] },
    { n:2, titulo:"Diseño e implementación",
      bajada:"Del problema definido a la intervención en terreno",
      estado:"bloqueado", cuando:"Se abre al cerrar el primer momento" },
    { n:3, titulo:"Evaluación y cierre",
      bajada:"Resultados, ajustes y lo que queda instalado",
      estado:"bloqueado", cuando:"Se abre al final del semestre" }
  ],

  practica: {
    estudiante:  "Tomás Andreu",
    carrera:     "Trabajo Social · Pontificia Universidad Católica de Chile",
    institucion: "Fundación Junto al Barrio",
    supervisor:  "Martín Santander",
    proyecto:    "Fondo Local de Desarrollo · Espacios para la Niñez",
    socio:       "Fundación El Sauce",
    semanasTotales: 16
  },

  semanas: [
    {
      n: 1,
      desde: "11/08",
      hasta: "15/08",
      titulo: "Inserción",
      bajada: "Conocer la Fundación desde dentro, entrar al proyecto y asumir el primer encargo",
      sintesis: "La primera semana pasa de la inducción a la producción en cuatro jornadas. La " +
                "entrada tiene una particularidad: ya conocía Junto al Barrio como participante " +
                "de sus proyectos desde una organización de Los Nogales, y ahora la mira desde " +
                "dentro. Esa doble posición ordena la semana entera.",
      /* lo que quedó comprometido en la semana */
      productos: [
        "Diseño metodológico del Módulo 2 de la Escuela de Líderes Comunitarios",
        "Presentación de estructura del módulo",
        "Participación como facilitador en Graneros Crea"
      ],
      /* para el mapa de actores */
      actores: [
        { nombre:"Fundación Junto al Barrio", tipo:"institucion", rol:"Diseña y ejecuta el proyecto" },
        { nombre:"Oficina Local de la Niñez, Lo Espejo", tipo:"institucion", rol:"Aporta conocimiento situado y enfoque de derechos" },
        { nombre:"Fundación El Sauce", tipo:"institucion", rol:"Socio del fondo" },
        { nombre:"Dirigentes y liderazgos sociales", tipo:"comunidad", rol:"Destinatarios de la formación" },
        { nombre:"Niños y niñas", tipo:"comunidad", rol:"Sujetos de derecho, no destinatarios pasivos" },
        { nombre:"Empresas y autoridades locales", tipo:"otro", rol:"Participan en la visión comunal (Graneros)" }
      ],

      dias: [
        {
          n: 1,
          fecha: "11/08",
          titulo: "Primer día",
          lugar: "Casona de Providencia · Fundación Junto al Barrio",
          actores: ["Martín Santander", "Romina"],
          resumen: "Inducción con el equipo, presentación del Fondo Local de Desarrollo Espacios " +
                   "para la Niñez y primera delimitación de mi participación.",
          hitos: [
            "Inducción sobre propósito y líneas de trabajo de la Fundación",
            "Presentación formal del proyecto y del equipo cercano",
            "Se acuerda que mi trabajo se vincule a la Escuela de Líderes Comunitarios",
            "Se avisa la reunión del día siguiente con la OLN de Lo Espejo"
          ],
          aprendizaje: "Trabajar con niñeces no es diseñar actividades dirigidas a ellas, sino " +
                       "generar espacios donde sean reconocidas como sujetos de derecho y " +
                       "participantes de las decisiones que afectan sus barrios.",
          parrafos: [
            "Recuerdo el primer día de práctica como una jornada cargada de emociones y expectativas. Durante los días anteriores había intentado prepararme investigando más sobre Fundación Junto al Barrio, aunque no era una institución completamente desconocida para mí. Yo ya había participado anteriormente en algunos de sus proyectos, como integrante de una organización comunitaria de Los Nogales y, por lo tanto, como participante de las iniciativas que la Fundación desarrollaba en el territorio en calidad de usuario. Sin embargo, hasta ese momento nunca había comprendido del todo cómo funcionaba internamente ni qué ocurría detrás de los proyectos en los que había participado.",
            "Esto hacía que comenzar mi práctica ahí tuviera para mí un significado especial. Vengo de la población Los Nogales, en Estación Central, un territorio que históricamente ha enfrentado distintas situaciones de vulnerabilidad y que, al mismo tiempo, posee una importante trayectoria de organización comunitaria. Junto al Barrio, además, es una fundación que nació precisamente trabajando en este sector. Por eso, entrar a la institución significaba relacionarme de una manera distinta con una organización que había conocido desde el trabajo comunitario. Había una especie de cambio de bando.",
            "Llegué ese día con muchas preguntas. Martín Santander, quien sería mi supervisor institucional, me había adelantado algunos detalles generales de la práctica, pero todavía no tenía claridad sobre cuáles serían mis tareas concretas. También tenía curiosidad por conocer en qué se había transformado la Fundación después de su paso por Los Nogales. Mi imagen de Junto al Barrio todavía estaba muy asociada a aquella organización que años atrás funcionaba desde el segundo piso de una sede comunitaria de la población, por lo que tampoco dimensionaba completamente su crecimiento ni la cantidad de proyectos que actualmente desarrolla.",
            "Al llegar a la oficina fui recibido por Martín, quien había preparado una inducción junto al equipo con el que trabajaría durante el semestre. La propia infraestructura me permitió dimensionar rápidamente ese crecimiento. La Fundación funciona actualmente en una antigua casona de Providencia, distribuida en distintos pisos y espacios de trabajo. Cuestión que me permitió comprender la diversidad de disciplinas que intervienen en los proyectos y cómo una intervención territorial necesita también de una estructura institucional habilitante.",
            "Durante la inducción revisamos el propósito de la Fundación, sus principales líneas de trabajo y el proyecto en el que participaría. Allí conocí formalmente a Romina, gestora comunitaria, con quien junto a Martín conformaríamos el equipo más cercano de mi práctica. El proyecto corresponde al Fondo Local de Desarrollo Espacios para la Niñez, desarrollado en colaboración con Fundación El Sauce. Además de ser un fondo, es una intervención para formar a dirigentes y liderazgos sociales e incorporar un enfoque de niñez en sus proyectos y en su formación como dirigentes.",
            "Desde las primeras conversaciones apareció entonces una idea que sería importante para mi práctica: trabajar con niñeces no significaba solamente diseñar actividades dirigidas hacia ellas, sino preguntarse cómo generar espacios donde fueran reconocidas como sujetos de derecho y participantes de las decisiones que afectan sus barrios. Desde Trabajo Social, esto comenzaba a abrir una dimensión bastante más profunda de la intervención. La comunidad no podía pensarse únicamente desde sus dirigentes adultos, sino también desde quienes habitualmente tienen menos posibilidades de intervenir en las decisiones territoriales.",
            "Ese mismo día conversamos también sobre los productos esperados durante el semestre y comenzamos a delimitar mi participación. Con Martín acordamos que una parte importante de mi trabajo estaría vinculada al apoyo y diseño de la Escuela de Líderes Comunitarios, particularmente en aquellos contenidos relacionados con niñez y participación.",
            "Antes de terminar la jornada, además, se me informó que durante el siguiente día participaríamos en una reunión con la Oficina Local de la Niñez de Lo Espejo. Esto reforzó la sensación de que mi inserción comenzaría bastante rápidamente: en pocas horas había pasado de conocer de manera general la Fundación a integrarme a un equipo, identificar una línea concreta de trabajo y comenzar a trabajar y dialogar con agentes externos.",
            "Al finalizar este primer día me quedó especialmente presente la particularidad del lugar desde el cual estaba comenzando mi práctica. Volver a encontrarme con Junto al Barrio desde una posición distinta me hizo pensar también en mi propio recorrido. Una institución que antes había conocido desde mi experiencia comunitaria ahora se convertía en un espacio de aprendizaje profesional. Creo que esa doble mirada puede convertirse en una fortaleza durante este proceso, siempre que sea capaz también de cuestionar mis propias ideas previas y abrirme a comprender otras formas de trabajar territorialmente."
          ]
        },

        {
          n: 2,
          fecha: "13/08",   /* jueves 13 de agosto */
          titulo: "Segundo día",
          lugar: "Lo Espejo · Oficina Local de la Niñez",
          actores: ["Martín Santander", "Romina", "Equipo OLN Lo Espejo"],
          resumen: "Reunión con la Oficina Local de la Niñez sobre enfoque de derechos y " +
                   "metodologías para recoger la opinión de niños y niñas. De vuelta, acceso a " +
                   "los sistemas y documentos internos del proyecto.",
          hitos: [
            "Reunión con la coordinadora y el equipo profesional de la OLN",
            "Revisión de las metodologías que usarán los dirigentes con niños y niñas",
            "Entrega de computador y correo institucional",
            "Revisión de cronogramas, antecedentes y herramientas metodológicas del proyecto"
          ],
          aprendizaje: "La articulación interinstitucional no sirve sólo para coordinar recursos: " +
                       "pone en conversación distintas formas de conocer una misma realidad. " +
                       "Evita que el proyecto se diseñe desde el escritorio.",
          parrafos: [
            "El segundo día comenzó con una reunión en la comuna de Lo Espejo junto a la Oficina Local de la Niñez (OLN). Allí participamos junto a Martín y Romina en una instancia con la coordinadora y parte del equipo profesional, compuesto principalmente por trabajadores sociales y psicólogos. La reunión daba continuidad a conversaciones que Fundación Junto al Barrio ya venía sosteniendo con la OLN, particularmente respecto al enfoque de derechos y a las metodologías que se utilizarían para incorporar la opinión de niños y niñas dentro del proyecto.",
            "La reunión fue especialmente significativa porque permitió profundizar varias consideraciones que, desde mi experiencia previa trabajando con niñeces en la organización de la que formo parte en Estación Central, yo ya venía teniendo presentes. En mi caso, no era nuevo pensar que el trabajo con niños y niñas debía ir más allá del buen trato o de generar actividades atractivas, y que debía existir una preocupación real por su participación y por reconocerlos como sujetos de derecho. Sin embargo, sí fue interesante observar cómo estas discusiones empezaban a permear al equipo y a modificar ciertas ideas iniciales respecto al proyecto.",
            "Durante la reunión se discutieron principalmente las metodologías que los dirigentes comunitarios podrían utilizar para recoger las opiniones de niños y niñas. A partir de las observaciones del equipo de la OLN comenzaron a revisarse algunas propuestas iniciales y, sobre todo, la manera en que debía pensarse la formación de los líderes comunitarios. Para Martín y Romina, según lo que pude observar, fue importante dimensionar que el enfoque de niñez no podía reducirse solamente a una cuestión de trato, sino que implicaba incorporar una perspectiva garante de derechos de manera mucho más transversal.",
            "Algo que valoré especialmente de esta instancia fue precisamente esa posibilidad de articular conocimientos distintos. Por una parte, Fundación Junto al Barrio aportaba desde el diseño, la planificación y la ejecución del proyecto; por otra, los profesionales de la OLN contribuían desde un conocimiento mucho más situado de la realidad comunal y desde su relación directa con niños, niñas, familias y redes institucionales. Más que entender estos saberes como separados, la reunión permitió ver cómo podían complementarse para tomar mejores decisiones.",
            "Esta experiencia también me hizo pensar en la importancia que tiene, dentro de la intervención social, evitar que los proyectos se diseñen solamente desde el escritorio. La planificación y los conocimientos técnicos son fundamentales, pero adquieren mayor sentido cuando pueden contrastarse con quienes conocen de manera cotidiana el territorio y sus dinámicas. En ese sentido, la reunión con la OLN me permitió observar de manera bastante concreta cómo la articulación interinstitucional puede enriquecer una intervención, no solamente porque permite coordinar recursos, sino porque pone en conversación distintas formas de conocer una misma realidad.",
            "Al regresar a la Fundación pudimos conversar y reposar varias de estas ideas como equipo. Algo que comencé a valorar desde estos primeros días fue la relación de trabajo que se fue construyendo entre Martín, Romina y yo. Inicialmente existía cierta cautela al momento de asignarme tareas, algo comprensible considerando que recién comenzaba mi práctica. Sin embargo, rápidamente pude ir integrándome mediante responsabilidades concretas y una distribución bastante fluida del trabajo. Esto me permitió sentir que mi participación no estaba limitada únicamente a observar, sino que progresivamente podía aportar desde mis propias experiencias y conocimientos.",
            "Ese mismo día también recibí un computador institucional y un correo de la Fundación, y comencé a familiarizarme con sus sistemas de trabajo y archivos internos. Pude revisar documentos del proyecto, cronogramas, antecedentes, herramientas metodológicas y otros materiales elaborados previamente. Esta parte de la inserción me permitió comprender de mejor manera la estructura que sostiene una intervención social. Muchas veces, desde fuera, uno observa principalmente las actividades que ocurren en terreno, pero detrás de ellas existe un trabajo importante de planificación, coordinación, registro y seguimiento.",
            "Además, durante la jornada tuve la oportunidad de reencontrarme con personas de la Fundación que ya conocía por experiencias anteriores. El año anterior había participado, desde una organización comunitaria, en una iniciativa vinculada a la alianza entre Junto al Barrio y Mallplaza, donde colaboramos en la postulación e implementación de un proyecto junto al Comité Ambiental Comunal para intervenir un espacio de Los Nogales. Encontrarme nuevamente con quienes me habían acompañado en ese proceso fue significativo, porque esas experiencias habían sido también parte de mi aprendizaje respecto a la formulación de proyectos y al trabajo comunitario.",
            "Ese reencuentro hizo todavía más evidente el cambio de lugar desde el cual ahora me vinculaba con la Fundación. Antes había participado principalmente como dirigente o integrante de una organización territorial; ahora comenzaba a conocer los procesos desde dentro de la institución y desde mi formación profesional. Más que sentir ambas experiencias como separadas, empecé a notar que podían retroalimentarse: mi trayectoria comunitaria me permitía aportar ciertas sensibilidades y conocimientos al equipo, mientras que la práctica comenzaba a entregarme nuevas herramientas para releer críticamente mis propias experiencias anteriores.",
            "Al finalizar la jornada sentí que mi proceso de inserción estaba avanzando con rapidez. En pocos días ya había comenzado a conocer el funcionamiento interno de la Fundación, participar en reuniones con instituciones externas, acceder a los documentos del proyecto y asumir responsabilidades concretas dentro del equipo. Más que sentirme únicamente como estudiante en práctica, comenzaba progresivamente a encontrar un lugar dentro del equipo."
          ]
        },

        {
          n: 3,
          fecha: "14/08",
          titulo: "Tercer día",
          lugar: "Fundación Junto al Barrio",
          actores: ["Romina", "Martín Santander", "Equipo Graneros Crea"],
          resumen: "Primer encargo concreto: el diseño metodológico del Módulo 2 de la Escuela de " +
                   "Líderes Comunitarios. Preparación del evento Graneros Crea.",
          hitos: [
            "Reparto de tareas con Romina: ella lo técnico, yo lo metodológico",
            "Revisión de materiales de formaciones anteriores",
            "Primera propuesta de guion del Módulo 2",
            "Reunión de preparación de Graneros Crea y trabajo logístico"
          ],
          aprendizaje: "La flexibilidad de roles ante las necesidades de una actividad no es " +
                       "desorganización: es parte de la capacidad de respuesta que exige el " +
                       "trabajo social y comunitario.",
          parrafos: [
            "Durante el tercer día el trabajo comenzó a tomar una forma más concreta. Junto a Martín y Romina definimos que uno de mis primeros encargos sería participar en el desarrollo del Módulo 2 de la Escuela de Líderes Comunitarios, incorporando también las observaciones que habíamos recibido desde la OLN.",
            "Con Romina distribuimos las tareas de manera bastante fluida. Ella quedó más vinculada a las coordinaciones técnicas y yo asumí una parte más metodológica, relacionada con la estructura del módulo, el diseño de actividades y la preparación de una presentación. Para eso revisé materiales de formaciones anteriores y comencé a elaborar una primera propuesta de guion.",
            "Este momento fue importante porque sentí que mi inserción avanzaba desde la observación hacia una participación más activa. Ya no se trataba solamente de conocer el proyecto, sino de empezar a producir materiales que posteriormente serían utilizados en una intervención concreta.",
            "Durante la jornada también participé en una reunión de preparación de Graneros Crea, actividad en la que decidí colaborar voluntariamente debido a mi interés por el trabajo con jóvenes. La preparación involucró también tareas logísticas dentro de la oficina, como ordenar materiales, armar cajas y cargar implementos para el evento.",
            "Esto me hizo pensar en algo que conozco bien desde el trabajo comunitario: muchas veces existen roles y planificaciones claras, pero las necesidades de una actividad obligan a adaptarse y colaborar más allá de las funciones definidas. Ver que esto también ocurre dentro de una fundación con años de experiencia me permitió entender que cierta flexibilidad no necesariamente implica desorganización, sino que también puede ser parte de la capacidad de respuesta que exige el trabajo social y comunitario."
          ]
        },

        {
          n: 4,
          fecha: "15/08",
          titulo: "Cuarto día",
          lugar: "Graneros",
          actores: ["Marcos", "Vecinos y jóvenes de Graneros", "Juntas de vecinos", "Centros de estudiantes", "Empresas", "Autoridades"],
          resumen: "Terreno completo en Graneros Crea: diálogo intergeneracional sobre identidad, " +
                   "reputación y experiencia de la comuna, con la Fundación facilitando.",
          hitos: [
            "Traslado y montaje pese a la lluvia",
            "Mesas de trabajo con collages y representaciones del territorio",
            "Presentación de cada mesa al resto del grupo",
            "Rol de la Fundación como facilitadora entre actores diversos"
          ],
          aprendizaje: "Una intervención no siempre consiste en entregar una solución concreta: " +
                       "también es crear las condiciones para que distintos actores puedan " +
                       "encontrarse, escucharse y proyectar colectivamente su territorio.",
          parrafos: [
            "El cuarto día asistí al evento Graneros Crea, que se había estado preparando durante las jornadas anteriores. Me trasladé junto a Marcos, quien también vive en Estación Central, y coordinamos el viaje hacia Graneros. Ese día estaba lloviendo bastante, por lo que inicialmente tenía dudas respecto a la participación que tendría la actividad, especialmente considerando que una parte importante de la convocatoria estaba dirigida a jóvenes.",
            "Al llegar pude notar inmediatamente la dimensión de la producción: había una gran cantidad de materiales, mesas de trabajo, amplificación, iluminación y una infraestructura preparada para sostener una jornada completa. Más allá de eso, lo que más me llamó la atención fue el propósito de la actividad: generar un espacio de diálogo intergeneracional entre vecinos de Graneros para reflexionar colectivamente sobre la identidad, reputación, personalidad y experiencia de la comuna.",
            "El trabajo se desarrolló en distintas mesas, donde los participantes fueron construyendo collages y representaciones que luego presentaron al resto del grupo. Participaron vecinos, jóvenes, centros de estudiantes, juntas de vecinos, empresas y autoridades, con la Fundación cumpliendo un rol de facilitación y articulación entre estos distintos actores.",
            "En lo personal, fue una experiencia de terreno muy nutritiva, especialmente por la participación juvenil. Me hizo pensar en la importancia de generar espacios de encuentro que permitan detenerse a conversar sobre el territorio y sobre cómo se quiere vivir en él. Muchas veces las respuestas a los problemas comunitarios se concentran en soluciones inmediatas, pero difícilmente pueden sostenerse en el tiempo si no incorporan a las nuevas generaciones ni generan instancias donde las personas puedan conocerse, dialogar y construir sentidos comunes.",
            "También fue interesante observar esta experiencia desde el lado institucional. Me permitió valorar que una intervención no siempre consiste en entregar una solución concreta, sino también en crear las condiciones para que distintos actores puedan encontrarse, escucharse y proyectar colectivamente su territorio."
          ]
        }
      ]
    },

    {
      n: 2,
      desde: "18/08",
      hasta: "21/08",
      titulo: "Producir",
      bajada: "El Módulo 2 toma forma, se revisa con el equipo y aparece la pregunta por lo que queda instalado",
      sintesis: "La semana en que la inserción deja de ser observación y pasa a ser producción. " +
                "El diseño del Módulo 2 se presenta, se retroalimenta y se ajusta —los cambios son " +
                "metodológicos, no de contenido—, y aparece una pregunta que ordena el resto: si " +
                "lo que se construye sirve sólo a este proyecto o deja capacidades en la Fundación.",
      productos: [
        "Primera estructura del Módulo 2 presentada al equipo",
        "Revisión de bibliografía, experiencias de otras fundaciones y documentos institucionales",
        "Versión ajustada del Módulo 2 tras la retroalimentación"
      ],
      actores: [
        { nombre:"Fundación Junto al Barrio", tipo:"institucion", rol:"Revisa y retroalimenta el módulo" },
        { nombre:"Fundación El Sauce", tipo:"institucion", rol:"Socio del proyecto para el que se diseña" },
        { nombre:"Dirigentes de la Escuela de Líderes", tipo:"comunidad", rol:"Destinatarios del módulo" }
      ],

      dias: [
        {
          n: 1,
          fecha: "18/08",
          titulo: "Martes",
          lugar: "Fundación Junto al Barrio",
          actores: ["Trabajo autónomo"],
          resumen: "Diseño del Módulo 2 y revisión de bibliografía, experiencias de otras " +
                   "fundaciones y documentos institucionales sobre enfoque de niñez.",
          hitos: [
            "Primera estructura del Módulo 2 presentada para revisión del equipo",
            "Revisión de bibliografía y experiencias de otras fundaciones",
            "Revisión de documentos institucionales"
          ],
          aprendizaje: "Un producto construido para una intervención específica también puede " +
                       "dejar capacidades instaladas dentro de la propia Fundación.",
          parrafos: [
            "Durante el martes avancé principalmente en el diseño del Módulo 2 de la Escuela de Líderes Comunitarios, presentando una primera estructura para revisar junto al equipo si las líneas de trabajo que estábamos proyectando iban en una dirección adecuada. Fue también una jornada de bastante trabajo autónomo, en la que pude revisar bibliografía, experiencias de otras fundaciones y documentos institucionales para conocer distintas formas de incorporar un enfoque de niñez dentro del trabajo organizacional.",
            "A partir de esta revisión comenzó a aparecer una inquietud que me acompañó durante esta segunda semana: si mi aporte debía concentrarse exclusivamente en el proyecto desarrollado junto a Fundación El Sauce o si, a partir de este trabajo, podían desprenderse herramientas que en el futuro fueran útiles para Junto al Barrio de manera más transversal. Me pareció interesante pensar que un producto construido para una intervención específica también pudiera dejar capacidades instaladas dentro de la propia Fundación."
          ]
        },

        {
          n: 2,
          fecha: "20/08",
          titulo: "Jueves",
          lugar: "Fundación Junto al Barrio",
          actores: ["Romina", "Martín Santander"],
          resumen: "Reunión de revisión del Módulo 2. Los cambios que salen son metodológicos, " +
                   "no de contenido: cómo hacer que los dirigentes puedan usarlo.",
          hitos: [
            "Presentación de los avances del Módulo 2 al equipo",
            "Retroalimentación centrada en metodología",
            "Actividades sobre papel kraft reemplazadas por láminas con información y espacios de escritura"
          ],
          aprendizaje: "Diseñar una metodología requiere ir probando y ajustando, pensando " +
                       "constantemente en quiénes van a utilizarla.",
          parrafos: [
            "El jueves ya contaba con avances más significativos del Módulo 2, por lo que tuvimos una reunión con Romina y Martín para revisar y retroalimentar la propuesta. Gran parte de la conversación estuvo centrada en la metodología y en cómo hacer que los contenidos fueran comprensibles y útiles para los dirigentes que participarían de la formación.",
            "En este punto pude incorporar varias herramientas que ya conocía desde la educación popular y las metodologías participativas. Sentí que mi experiencia previa fue valorada por el equipo, especialmente cuando Romina y Martín me consultaban qué formatos podían funcionar mejor para facilitar el aprendizaje de los dirigentes.",
            "Los principales cambios fueron más bien metodológicos que de contenido. Por ejemplo, algunas actividades que inicialmente estaban pensadas para trabajarse directamente sobre papel kraft fueron reemplazadas por láminas con información y espacios de escritura, buscando facilitar la participación y ordenar mejor la experiencia. Esto me permitió ver cómo el diseño de una metodología también requiere ir probando, ajustando y pensando constantemente en quiénes van a utilizarla."
          ]
        },

        {
          n: 3,
          fecha: "21/08",
          titulo: "Viernes",
          lugar: "Fundación Junto al Barrio",
          actores: ["Romina", "Equipo de Junto al Barrio"],
          resumen: "Reunión con Romina y capacitación de comunicación para todo el equipo. " +
                   "Aparece la inserción como proceso personal, no sólo como cumplimiento de tareas.",
          hitos: [
            "Reunión de trabajo con Romina",
            "Capacitación de comunicación para todo el equipo",
            "Ejercicios prácticos de uso del espacio, voz y expresión corporal"
          ],
          aprendizaje: "La inserción en una organización no ocurre sólo desde las tareas ni desde " +
                       "sentirse bien recibido: hay un proceso personal de adquirir confianza y " +
                       "sentirse parte del espacio.",
          parrafos: [
            "El viernes llegué bastante cansado, principalmente porque durante esos días estaba trasladándome en bicicleta desde mi casa hasta la Fundación, un recorrido de aproximadamente ocho o nueve kilómetros. Durante la mañana tuve una reunión con Romina y posteriormente participé en una capacitación de comunicación dirigida a todo el equipo de Junto al Barrio.",
            "La capacitación abordó aspectos como el uso del espacio, la proyección de la voz, la expresión corporal y la manera de presentarse frente a otras personas. Cada integrante debía realizar ejercicios prácticos, lo que para mí terminó siendo bastante desafiante. Llevaba pocos días dentro de la Fundación y todavía me sentía tímido frente al equipo, algo que me llamó la atención porque normalmente no tengo grandes dificultades para desenvolverme en espacios públicos.",
            "Ese día fui más consciente de que la inserción en una organización no ocurre únicamente desde el cumplimiento de tareas o desde sentirse bien recibido. También existe un proceso personal de adaptación, de conocer a las personas, adquirir confianza y sentirse parte del espacio. A pesar de que hasta ese momento mi experiencia había sido muy positiva, todavía sentía ese pequeño «cuco» de estar entrando a un lugar nuevo y tratando de encontrar progresivamente mi lugar dentro del equipo."
          ]
        }
      ]
    },

    {
      n: 3,
      desde: "25/08",
      hasta: "28/08",
      titulo: "Traducir",
      bajada: "El módulo se cierra y empieza lo difícil: convertir teoría en una herramienta que otros puedan usar",
      sintesis: "La semana en que el trabajo cambia de naturaleza. Con el Módulo 2 terminado, " +
                "aparece un encargo nuevo —una guía metodológica para los dirigentes— y con él una " +
                "dificultad que no es de información sino de criterio: qué dejar fuera. En paralelo, " +
                "una conversación sobre las líneas de trabajo de la Fundación abre una pregunta " +
                "personal: qué tipo de profesional quiero ser y cómo eso se conecta con Los Nogales.",
      productos: [
        "Diseño del Módulo 2 terminado, con puntos pendientes de revisión",
        "Guía metodológica para los dirigentes: primeros contenidos escritos",
        "Organización del material recopilado y primer esbozo del organigrama de la Fundación"
      ],
      actores: [
        { nombre:"Fundación Junto al Barrio", tipo:"institucion", rol:"Articula con empresas, ministerios y actores públicos en varias zonas del país" },
        { nombre:"Dirigentes de la Escuela de Líderes", tipo:"comunidad", rol:"Destinatarios de la guía metodológica" },
        { nombre:"Los Nogales, Estación Central", tipo:"comunidad", rol:"Territorio propio: la brújula de la reflexión profesional" }
      ],

      dias: [
        {
          n: 1,
          fecha: "25/08",
          titulo: "Martes",
          lugar: "Fundación Junto al Barrio",
          actores: ["Benjamín", "Trabajo autónomo"],
          resumen: "Cierre del diseño del Módulo 2 y conversación sobre las líneas de trabajo de " +
                   "la Fundación. De ahí sale una idea: usar la práctica para conocer trayectorias.",
          hitos: [
            "Diseño del Módulo 2 terminado, con elementos pendientes de revisión con Romina y Martín",
            "Reunión con Benjamín sobre las líneas de trabajo y la articulación con empresas, ministerios y otros actores",
            "Surge la idea de sostener conversaciones informales con trayectorias del equipo"
          ],
          aprendizaje: "La práctica no es sólo un lugar donde cumplir tareas: también es un lugar " +
                       "desde el cual observar trayectorias posibles y construir referentes para el " +
                       "propio desarrollo profesional.",
          parrafos: [
            "Durante el martes terminé el diseño del Módulo 2 y tuve una reunión con Benjamín para conocer con mayor profundidad algunas líneas de trabajo de la Fundación. Me llamó especialmente la atención su mirada estratégica y la capacidad de Junto al Barrio para articularse con empresas, ministerios y distintos actores en varias zonas del país.",
            "Esta conversación despertó una reflexión que me ha acompañado durante bastante tiempo. Siento que muchas de las experiencias académicas, profesionales y de voluntariado que he podido tener adquieren mayor sentido cuando puedo devolver parte de esos aprendizajes al lugar donde nací, Los Nogales. Existe en mí una especie de brújula interna que constantemente me lleva a preguntarme cómo fortalecer el trabajo que realizo en ese territorio a partir de las herramientas y oportunidades que he ido adquiriendo.",
            "A partir de esa misma conversación se me ocurrió también aprovechar mi paso por la Fundación para generar algunas reuniones informales con personas cuya trayectoria considero especialmente interesante. La idea sería tener pequeños espacios de conversación, incluso durante el almuerzo, que me permitan conocer sus experiencias profesionales, las decisiones que han ido tomando, los aprendizajes que han acumulado y la forma en que comprenden hoy la intervención social y el desarrollo territorial.",
            "Esto nace también porque, en estas primeras semanas, algunas personas de la Fundación me han transmitido bastante a partir de sus propias trayectorias. Más allá de los conocimientos técnicos, me interesa comprender los recorridos personales y profesionales que hay detrás de quienes hoy ocupan ciertos roles dentro de la organización. Pienso que conversar con personas como Verónica Robles, subgerenta de Impacto, o Nicolás Cruz, quien además vivió en Los Nogales y fue parte importante del crecimiento de la Fundación, podría fortalecer mucho mi propia reflexión profesional.",
            "No lo veo solamente como una forma de conocer mejor a Junto al Barrio, sino también como una oportunidad para preguntarme qué tipo de profesional quiero ser, qué experiencias quiero construir y cómo podría, en el futuro, articular esas capacidades con mi propio arraigo territorial. En ese sentido, la práctica empieza a convertirse no solo en un espacio donde cumplir tareas, sino también en un lugar desde el cual observar trayectorias posibles y construir referentes para mi propio desarrollo profesional.",
            "Después de esta reunión terminé la propuesta del módulo, aunque quedaron algunos elementos pendientes de revisión con Romina y Martín, quienes durante esos días se encontraban distribuyendo su tiempo entre otros proyectos de la Fundación."
          ]
        },

        {
          n: 2,
          fecha: "27/08",
          titulo: "Jueves",
          lugar: "Fundación Junto al Barrio",
          actores: ["Trabajo autónomo"],
          resumen: "Primer insumo pedagógico propio: la guía metodológica para los dirigentes. " +
                   "La dificultad no es reunir información, es elegir qué entra.",
          hitos: [
            "Inicio de la guía metodológica que se entregará a los dirigentes participantes",
            "Jornada dedicada a revisar, sintetizar y escribir",
            "Primera vez elaborando un insumo pedagógico de este tipo"
          ],
          aprendizaje: "Producir una herramienta metodológica también implica decidir: priorizar " +
                       "contenidos, traducir conceptos complejos a un lenguaje accesible y pensar " +
                       "en las necesidades concretas de quienes la van a usar.",
          parrafos: [
            "Con el diseño del Módulo 2 prácticamente terminado, comencé a trabajar con mayor autonomía en la elaboración de una guía metodológica que sería entregada a los dirigentes participantes.",
            "Era la primera vez que elaboraba un insumo pedagógico de este tipo, por lo que rápidamente me encontré con una dificultad: existía mucha teoría, enfoques y materiales posibles de incorporar, pero el desafío no estaba en reunir información, sino en seleccionar aquello que realmente fuera útil y comprensible para quienes utilizarían la guía.",
            "Gran parte de la jornada estuvo dedicada a revisar, sintetizar y escribir. Este proceso me permitió comprender que producir una herramienta metodológica también implica tomar decisiones: priorizar contenidos, traducir conceptos complejos a un lenguaje accesible y pensar constantemente en las necesidades concretas de sus destinatarios."
          ]
        },

        {
          n: 3,
          fecha: "28/08",
          titulo: "Viernes",
          lugar: "Fundación Junto al Barrio",
          actores: ["Trabajo autónomo"],
          resumen: "Trabajo autónomo en la guía y ordenamiento de todo lo recopilado. Empieza a " +
                   "dibujarse un organigrama para entender el funcionamiento interno.",
          hitos: [
            "Avance de la guía metodológica y de otros productos de la práctica",
            "Organización de la información recopilada en las semanas anteriores",
            "Primera estructura de un organigrama de la Fundación"
          ],
          aprendizaje: "Ordenar lo recopilado y dibujar la estructura interna también es trabajo: " +
                       "sin ese mapa no se entiende cómo circulan las decisiones en la organización.",
          parrafos: [
            "El viernes continué principalmente con trabajo autónomo, avanzando en la guía metodológica y en otros productos asociados a mi práctica.",
            "También dediqué parte de la jornada a organizar la información que había ido recopilando durante las semanas anteriores y a comenzar a estructurar un organigrama que me permitiera comprender mejor el funcionamiento interno de la Fundación."
          ]
        }
      ]
    },

    {
      n: 4,
      desde: "01/09",
      hasta: "04/09",
      titulo: "Aterrizar",
      bajada: "La propuesta se ajusta a las condiciones reales y aparece la pregunta que ordena el resto de la práctica",
      sintesis: "La semana de los ajustes. La revisión con Martín baja el módulo del escenario " +
                "ideal al que puede aparecer en terreno, y la guía pasa de los marcos teóricos a " +
                "las fichas concretas. Al cierre aparece una pregunta más grande que el encargo: " +
                "cómo se incorpora realmente la niñez en los espacios de participación de la " +
                "Fundación, y qué condiciones necesitan quienes cuidan para poder participar.",
      productos: [
        "Módulo 2 con dos alternativas de planificación según el tamaño de la convocatoria",
        "Fichas de actividades: cuatro metodologías adaptadas por rango etario",
        "Guía comprometida para su cierre, con el nombre definitivo aún pendiente"
      ],
      actores: [
        { nombre:"Fundación Junto al Barrio", tipo:"institucion", rol:"Revisa el módulo y proyecta el uso interno de las herramientas" },
        { nombre:"Oficina Local de la Niñez, Lo Espejo", tipo:"institucion", rol:"Retroalimentación técnica pendiente para validar las consideraciones" },
        { nombre:"Dirigentes de la Escuela de Líderes", tipo:"comunidad", rol:"Aplicarán las metodologías con niños y niñas de su territorio" },
        { nombre:"Mujeres que sostienen la participación comunitaria", tipo:"comunidad", rol:"Sobre ellas recaen también las responsabilidades de cuidado" }
      ],

      dias: [
        {
          n: 1,
          fecha: "01/09",
          titulo: "Martes",
          lugar: "Fundación Junto al Barrio",
          actores: ["Martín Santander", "Equipo del proyecto"],
          resumen: "Revisión del Módulo 2 con Martín. Una observación sencilla —cuánta gente va a " +
                   "llegar— obliga a rediseñar las actividades con dos alternativas.",
          hitos: [
            "Presentación de los avances del Módulo 2 a Martín",
            "Observación sobre la convocatoria: no sólo 20 o 30 dirigentes, también un grupo menor",
            "Incorporación de dos alternativas dentro de la planificación",
            "Reunión de equipo: acciones pendientes y espera de una nueva instancia con la OLN"
          ],
          aprendizaje: "Pensar la metodología no sólo desde el escenario ideal, sino también desde " +
                       "las condiciones reales que pueden aparecer en terreno.",
          parrafos: [
            "El martes pude reunirme nuevamente con Martín para presentar los avances del Módulo 2. A partir de la revisión, me hizo algunas observaciones que ayudaron a aterrizar mejor la propuesta. Una de ellas tenía que ver con la cantidad de participantes: yo había diseñado varias actividades pensando principalmente en un grupo de entre 20 y 30 dirigentes, pero Martín me hizo notar que también debía considerar la posibilidad de una asistencia menor.",
            "A partir de eso incorporé dos alternativas dentro de la planificación, de manera que las actividades pudieran adaptarse tanto a una convocatoria amplia como a un grupo más reducido. Me pareció una observación sencilla, pero importante, porque me permitió pensar la metodología no solamente desde el escenario ideal, sino también desde las condiciones reales que pueden aparecer en terreno.",
            "Ese mismo día tuvimos una reunión de equipo para revisar las acciones pendientes y las próximas etapas del proyecto. Seguíamos esperando una nueva instancia con la OLN, cuya retroalimentación técnica sería importante para complementar y validar varias de las consideraciones que estábamos incorporando."
          ]
        },

        {
          n: 2,
          fecha: "03/09",
          titulo: "Jueves",
          lugar: "Fundación Junto al Barrio",
          actores: ["Trabajo autónomo"],
          resumen: "La guía pasa de los marcos metodológicos a las fichas concretas: cuatro " +
                   "metodologías adaptadas por rango etario.",
          hitos: [
            "Paso de la revisión de marcos metodológicos a la redacción y diseño de las fichas de actividades",
            "Cuatro metodologías adaptadas según rangos etarios",
            "Incorporación de elementos de educación popular y de metodologías participativas",
            "Revisión de experiencias de otras organizaciones y profesionales del área"
          ],
          aprendizaje: "El ejercicio no es reunir información, sino discernir qué contenidos son " +
                       "realmente necesarios para el propósito de la guía y cómo traducirlos de " +
                       "manera clara y aplicable para dirigentes comunitarios.",
          parrafos: [
            "El jueves continué avanzando en la guía vinculada a la participación y voz de la niñez. En esta etapa pasé de la revisión de marcos metodológicos a la redacción y diseño concreto de las fichas de actividades.",
            "Uno de los principales desafíos fue lograr sintetizar una gran cantidad de información sin perder aquellos elementos técnicos necesarios para trabajar desde un enfoque garante de derechos. Más que reunir información, el ejercicio consistió en discernir qué contenidos realmente eran necesarios para el propósito de la guía y cómo traducirlos de una manera clara y aplicable para dirigentes comunitarios.",
            "En concreto, comencé a desarrollar cuatro metodologías adaptadas según rangos etarios, incorporando también elementos provenientes de la educación popular y de metodologías participativas. Si bien no me considero especialista en intervención pedagógica, pude realizar una revisión de experiencias y propuestas desarrolladas por distintas organizaciones y profesionales vinculados a estas temáticas, adaptándolas al contexto del proyecto y a los objetivos de Fundación Junto al Barrio."
          ]
        },

        {
          n: 3,
          fecha: "04/09",
          titulo: "Viernes",
          lugar: "Fundación Junto al Barrio",
          actores: ["Martín Santander"],
          resumen: "Retroalimentación con Martín. Aparece la posibilidad de que las herramientas " +
                   "queden instaladas y, con ella, la pregunta por la niñez y por quienes cuidan.",
          hitos: [
            "Nueva instancia de retroalimentación con Martín",
            "Se abre la posibilidad de que las herramientas queden en la Fundación para capacitación interna",
            "Aparece el nudo de los cuidados: quiénes sostienen la participación comunitaria y en qué condiciones",
            "Compromiso de finalizar la guía; el nombre definitivo queda pendiente"
          ],
          aprendizaje: "Incorporar la niñez no se resuelve instalando una mesa con dibujos al " +
                       "costado: la pregunta es cómo entra dentro de las metodologías y de los " +
                       "espacios de participación, en lugar de quedar como un elemento adicional.",
          parrafos: [
            "El viernes tuve una nueva instancia de retroalimentación con Martín. Estas conversaciones me han ayudado también a moderar un poco la presión que yo mismo me genero por intentar que los productos de la práctica tengan un alcance muy amplio. Martín me planteó que efectivamente existía la posibilidad de que algunas de estas herramientas pudieran quedar instaladas dentro de la Fundación e incluso utilizarse posteriormente en procesos de capacitación interna.",
            "A partir de esa conversación comenzamos a discutir de manera más amplia qué significaría incorporar una perspectiva de niñez dentro del trabajo cotidiano de Junto al Barrio. Una de las ideas que apareció se relaciona con algo bastante concreto: buena parte de la participación comunitaria está sostenida por mujeres y, al mismo tiempo, las responsabilidades de cuidado recaen también mayoritariamente sobre ellas. Esto obliga a preguntarse qué condiciones generan las propias actividades comunitarias para que quienes cuidan puedan participar.",
            "Un ejemplo sencillo sería disponer de materiales, espacios o dinámicas que permitan que niños y niñas acompañen a sus cuidadores durante una reunión comunitaria. Sin embargo, la pregunta que comenzó a interesarme va más allá de instalar una mesa con dibujos: ¿cómo se incorpora realmente a la niñez dentro de las metodologías y espacios de participación de la Fundación, en lugar de considerarla solamente como un elemento adicional?",
            "Desde ese día esta pregunta comenzó a convertirse en una nueva línea de reflexión para mi práctica. También me comprometí con Martín a avanzar en la finalización de la guía, cuyo nombre definitivo todavía quedaba pendiente."
          ]
        }
      ]
    }
  ]
};

/* Lo que venía en borrador de dictado y quedó reemplazado por la versión
   redactada. No se muestra en la libreta; se conserva por si contiene algo
   que la redacción final dejó fuera —por ejemplo, que el módulo 2 se
   repartió "según la observación y retroalimentación de la OLN", o que la
   reunión de Graneros fue telemática y ocupó la tarde del jueves. */
const BORRADORES = {
  "semana1-dia3": "El tercer día pudimos hablar ya directamente con Martín sobre que el primer " +
    "producto de este trabajo en cuanto al fondo de desarrollo local espacio para la niñez, y " +
    "también en cuanto a mi intervención, era empezar a coordinar con Romina. Ese mismo día tuve " +
    "una reunión en que quedamos de qué íbamos a desarrollar el módulo dos de la escuela de " +
    "líderes comunitarios, y ahí también pudimos dividirnos según la observación y " +
    "retroalimentaciones que nos dio la Oficina Local de la Niñez. El día viernes fue más corto " +
    "de lo habitual porque a eso de las 12 íbamos a recibir una capacitación de comunicación. " +
    "Con Romina pudimos dividirnos el módulo dos: ella iba a preparar en conjunto las " +
    "consideraciones técnicas en base a lo que habíamos hablado, y yo lo metodológico y la " +
    "presentación de cómo estructurar el módulo dos. Ahí se puede adjuntar a través de esta " +
    "bitácora el trabajo hecho. || Después de esa reunión participé de la reunión de Graneros " +
    "Crea. En la Fundación hay eventos que necesitan más personas y, como se están haciendo " +
    "múltiples proyectos en varias partes de Chile, habían solicitado que algunas personas se " +
    "ofrecieran para asistir el sábado a un evento en Graneros. Me ofrecí: es un trabajo que han " +
    "hecho con colegios y escuelas de Graneros para involucrar a jóvenes en la visión comunal " +
    "que tienen junto a la junta de vecinos y las empresas presentes, sobre cómo quieren " +
    "desarrollar su comuna. Me preguntaron porque conocían mi trayectoria y querían saber si " +
    "quería ser parte como facilitador. Participé de la reunión por vía telemática, que consumió " +
    "el resto de la tarde del jueves."
};
