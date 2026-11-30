**Sistema de gestión aplicado a los Grupos de Estudio Autónomo**

*Propuesta de proyecto* 

Beltrán Cifuentes Héctor Manuel  
Muñoz Pico Juan Carlos  
Velandia Sarmiento Javier Salomon

Docente  
Ph.D. Humberto Sarria Zapata

Universidad Nacional de Colombia  
Facultad de Ciencias  
Departamento de Matemáticas  
Introducción a Ciencias de la Computación y a la Programación  
Bogotá D.C., 24 de septiembre de 2026

# **Resumen**

Este documento presenta la propuesta de un sistema de gestión de tutorías para los Grupos de Estudio Autónomo (GEA), adscritos a la división DIRACAD de la Universidad Nacional de Colombia. El programa existe, funciona y presta un servicio valioso a la comunidad estudiantil; sin embargo, no cuenta con un sistema unificado que permita que la información circule de manera confiable, sin depender de la disponibilidad de un tercero ni de canales no oficiales como WhatsApp o las redes sociales. El sistema propuesto centraliza en un único lugar la información esencial de cada sesión ofertada (quién la dicta, en qué salón se realiza, qué tema aborda y en qué franja horaria tiene lugar) y permite que los estudiantes se inscriban formalmente a las sesiones a las que asistirán, con control de cupo, de inscripciones duplicadas y de cruces de horario. Desde la perspectiva académica, el proyecto aplica los conceptos estudiados en el curso *Introducción a Ciencias de la Computación y a la Programación*, como listas, diccionarios y funciones, a problemas centrales de la computación: ordenamiento, búsqueda, validación de datos, mutabilidad de las estructuras y aplicación de paradigmas de programación. El núcleo del sistema se organiza en una arquitectura por capas que lo hace independiente de la interfaz, lo que permite probarlo por consola y reutilizarlo en otras áreas o programas de bienestar.  
*Palabras clave:* gestión de tutorías, sistemas de información, algoritmos de ordenamiento, estructuras de datos, validación de datos  
**Sistema de gestión aplicado a los Grupos de Estudio Autónomo**  
Los Grupos de Estudio Autónomo (GEA), adscritos a la división DIRACAD de la Universidad Nacional de Colombia, ofrecen sesiones de tutoría en distintas áreas a la comunidad estudiantil. El programa existe, funciona y presta un servicio valioso; sin embargo, la información sobre su oferta no está centralizada, lo que dificulta que los estudiantes la encuentren y que la dependencia la gestione. Este documento propone un sistema de información para resolver ese problema y describe su alcance, su diseño preliminar y el plan de trabajo previsto.

# **Planteamiento del problema**

La motivación de este proyecto surge de una experiencia directa de sus autores que, según han podido observar, se repite entre los estudiantes de primeros semestres que buscan vincularse a un GEA. A continuación se describen las principales dificultades identificadas.

* **Atención presencial sin garantía de respuesta.** Un estudiante interesado en participar en un GEA debe acudir físicamente a las oficinas para solicitar información. Sin embargo, esta gestión no garantiza una respuesta completa: quien atiende puede orientar de manera general sobre la existencia del programa, pero no siempre dispone, en el momento de la consulta, del horario, el tutor o el salón asignados a una sesión concreta.  
* **Dependencia de canales informales y volátiles.** Ante la falta de información inmediata, la respuesta habitual consiste en remitir al estudiante a canales externos e informales, como grupos de WhatsApp, canales de difusión o cuentas de Instagram. Estos medios no están diseñados para este fin, no garantizan que la información esté actualizada y exponen datos personales de los estudiantes, como su número de teléfono, fuera de los canales institucionales.  
* **Información dispersa y sin formato común.** La información de las distintas áreas de tutoría se encuentra repartida en formularios y hojas de cálculo independientes entre sí, sin un formato común ni un criterio unificado de organización. Esto dificulta consultarla, compararla o cruzarla, tanto para ampliar la oferta como para mejorar los procesos con base en información consistente.  
* **Ausencia de un mecanismo formal de inscripción.** No existe un mecanismo que permita a un estudiante confirmar formalmente su asistencia a una sesión determinada, y los formularios dispersos que se usan en su lugar impiden gestionar esa información de manera correcta y eficaz. En consecuencia, los tutores no pueden planear sus sesiones con base en el número real de asistentes.

En conjunto, estas dificultades muestran que el problema no es la falta de oferta de tutorías, sino la ausencia de un medio unificado y confiable para publicarla, consultarla y gestionar la asistencia a cada sesión.

# **Objetivos**

## **Objetivo general**

Diseñar, construir y validar un sistema de información que centralice la oferta de sesiones de los Grupos de Estudio Autónomo, de modo que cada sesión quede plenamente identificada por su tutor, salón, tema y horario, y que registre a los estudiantes inscritos garantizando en todo momento que dicho registro esté libre de duplicados.

## **Objetivos específicos**

1. Definir un modelo de datos que permita gestionar correctamente la información involucrada en los procesos de acompañamiento académico (tutorías).  
2. Implementar el registro y la consulta de tutorías por área, tutor, tema o franja horaria.  
3. Implementar la inscripción de estudiantes a una sesión, con control de cupo, de inscripciones duplicadas y de cruces de horario.  
4. Implementar algoritmos de ordenamiento y búsqueda con las estructuras de datos estudiadas en el curso, como listas, diccionarios y funciones, para organizar la oferta de sesiones por día, hora o disponibilidad de cupo.  
5. Generar reportes consolidados, como el número de inscritos por sesión y por área, que sirvan de base para la toma de decisiones y la mejora de los procesos de la dependencia.

# **Alcance**

Con el propósito de garantizar que el proyecto sea viable dentro del tiempo disponible para el curso, se definen a continuación los componentes que lo conforman, tanto funcionales como técnicos, así como aquellos que quedan explícitamente excluidos.

## **Componentes incluidos**

* Modelado de datos de las entidades estudiante, tutor y sesión, así como de las que surjan durante el análisis del *software*.  
* Aplicación de algoritmos computacionales para la transformación y gestión de la información.  
* Comunicación entre la interfaz y el servidor mediante una API REST sobre el protocolo HTTP.  
* Registro de sesiones por parte de tutores o coordinadores, con área, tutor, tema, salón, día, hora y cupo.  
* Inscripción de estudiantes a sesiones, con control de cupo, bloqueo de inscripciones duplicadas y detección de cruces de horario.  
* Ordenamiento y consulta de la oferta de sesiones por día, hora, tema o área.  
* Interfaz web que permita consultar y manipular la información de forma correcta y ordenada.  
* Ejecución y demostración del sistema en un entorno local, con datos de prueba.

## **Fuera de alcance**

* Reemplazar los sistemas oficiales de matrícula o de gestión académica de la universidad.  
* Dictar tutorías en línea o realizar videollamadas dentro del propio sistema.  
* Consolidar el sistema como herramienta oficial del GEA, así como cualquier otra disposición administrativa ajena a las competencias del equipo.  
* Desplegar el sistema en producción, ya sea en medios oficiales de la universidad o en servicios pagos.  
* Utilizar información real de la división.

# **Usuarios y roles**

El sistema contempla tres roles con permisos diferenciados, resumidos en la Tabla 1\. La capa de negocio verifica el rol de quien realiza cada operación antes de que la información llegue al modelo de datos.  
**Tabla 1**  
*Roles de usuario y permisos principales*

| Rol | Permisos principales |
| ----- | ----- |
| Estudiante | Consultar, filtrar y ordenar la oferta de sesiones; inscribirse a sesiones con cupo disponible; consultar sus propias inscripciones. |
| Tutor | Registrar las sesiones que dicta; consultar el número y la lista de inscritos en cada una de ellas. |
| Coordinador | Registrar y gestionar sesiones de cualquier área; gestionar el registro de tutores; consultar los reportes consolidados. |

# **Modelo de datos preliminar**

A partir del análisis inicial se identifican las entidades de la Tabla 2\. El modelo definitivo se precisará durante la fase de formulación.  
**Tabla 2**  
*Entidades del modelo de datos preliminar*

| Entidad | Atributos principales | Relaciones |
| ----- | ----- | ----- |
| Usuario | Identificador, nombre, correo institucional y rol (estudiante, tutor o coordinador). | Cada estudiante y cada tutor corresponde a un usuario. |
| Estudiante | Usuario asociado y programa académico. | Puede tener varias inscripciones. |
| Tutor | Usuario asociado y áreas que atiende. | Dicta una o varias sesiones. |
| Área | Identificador y nombre (por ejemplo, Cálculo, Física o Programación). | Agrupa varias sesiones. |
| Sesión | Identificador, área, tutor, tema, salón, día, hora de inicio, hora de fin y cupo máximo. | Pertenece a un área y a un tutor; recibe varias inscripciones. |
| Inscripción | Estudiante, sesión y fecha de inscripción. | Relaciona estudiantes y sesiones (relación de muchos a muchos). |

*Nota.* Cada par (estudiante, sesión) de la entidad Inscripción es único, lo que impide registrar inscripciones duplicadas desde el propio modelo de datos. El cupo disponible de una sesión se calcula como la diferencia entre su cupo máximo y el número de inscripciones registradas.

# **Algoritmos y estructuras de datos**

La Tabla 3 resume las técnicas previstas, su uso dentro del sistema y su complejidad temporal estimada.  
**Tabla 3**  
*Técnicas algorítmicas, uso y complejidad estimada*

| Técnica | Uso en el sistema | Complejidad |
| ----- | ----- | ----- |
| Ordenamiento por comparación | Presentar la oferta de sesiones ordenada por día, hora o cupo disponible. | O(*n* log *n*) |
| Filtrado de listas | Consultar la oferta por área, tutor, tema o franja horaria. | O(*n*) |
| Diccionarios (tablas de dispersión) | Indexar sesiones, tutores y estudiantes por identificador; verificar si un estudiante ya está inscrito en una sesión. | O(1) en promedio por consulta |
| Comparación de intervalos | Detectar cruces de horario de salones, tutores y estudiantes. | O(1) por par; O(*k*) por validación |
| Búsqueda indexada (consultas SQL) | Verificar en la base de datos el cupo disponible o si un estudiante ya se encuentra inscrito. | O(log *n*) con índice |

*Nota.* La variable *n* representa el número de sesiones registradas, y *k*, el número de sesiones con las que se compara una nueva; por ejemplo, las inscripciones vigentes de un estudiante o las sesiones de un salón en un mismo día. La complejidad del ordenamiento corresponde a un algoritmo eficiente, como el ordenamiento por mezcla (*merge sort*).  
Para detectar cruces de horario se emplea la comparación de intervalos: dos sesiones programadas el mismo día, con horas de inicio y fin (*i*1, *f*1) para la primera y (*i*2, *f*2) para la segunda, se cruzan si y solo si *i*1 \< *f*2 y, a la vez, *i*2 \< *f*1. La desigualdad estricta permite programar sesiones consecutivas, como una que termina a las 10:00 y otra que comienza a esa misma hora. Esta verificación se aplica al registrar una sesión, frente a las demás sesiones del mismo salón y del mismo tutor, y al inscribir a un estudiante, frente a las sesiones en las que ya está inscrito.  
Los algoritmos de ordenamiento, filtrado y validación de cruces se implementarán directamente en Python con listas, diccionarios y funciones, de modo que el núcleo del sistema refleje los conceptos estudiados en el curso. La base de datos, por su parte, se encargará de la persistencia de la información y de garantizar la integridad de los registros.

# **Arquitectura preliminar**

El sistema adopta una arquitectura por capas inspirada en el patrón Modelo-Vista-Controlador (MVC), cuyos componentes se describen en la Tabla 4\.  
**Tabla 4**  
*Componentes de la arquitectura por capas*

| Componente | Descripción |
| ----- | ----- |
| Vista | Interfaz web construida en React con la que interactúan estudiantes, tutores y coordinadores. Consume la información que entrega el controlador y la presenta según el rol del usuario. |
| Controlador | Expone la API REST: recibe las solicitudes HTTP provenientes de la vista, las dirige a la capa de negocio y devuelve las respuestas a la vista. |
| Capa de negocio | Valida los datos y aplica las reglas del sistema (rol de quien registra la información, cupo disponible, duplicados y cruces de horario) antes de que lleguen al modelo. Contiene los algoritmos de ordenamiento y búsqueda. |
| Modelo | Define las entidades del sistema y gestiona su almacenamiento en la base de datos SQL, incluidas las restricciones de integridad, como la unicidad de cada inscripción. |

El núcleo del sistema, compuesto por la capa de negocio y el modelo, no depende de la interfaz: puede probarse por consola y sustentarse sin navegador. Esta separación permite, además, reutilizarlo con los datos de otra área o de otro programa de bienestar.

# **Criterios de validación**

El sistema se considerará validado cuando supere, con datos de prueba, los casos descritos en la Tabla 5\. Las pruebas del núcleo se ejecutarán por consola, de forma independiente de la interfaz, y se repetirán después de la integración con el *frontend*.  
**Tabla 5**  
*Casos de prueba para la validación del sistema*

| N.º | Caso de prueba | Resultado esperado |
| :---: | ----- | ----- |
| 1 | Inscribir a un estudiante en una sesión con cupo disponible. | La inscripción se registra y el cupo disponible disminuye en uno. |
| 2 | Inscribir al mismo estudiante dos veces en la misma sesión. | El sistema rechaza la segunda inscripción. |
| 3 | Inscribir a un estudiante en una sesión sin cupo disponible. | El sistema rechaza la inscripción e informa que no hay cupo. |
| 4 | Inscribir a un estudiante en una sesión que se cruza con otra en la que ya está inscrito. | El sistema rechaza la inscripción e informa el cruce de horario. |
| 5 | Registrar una sesión en un salón, o con un tutor, ya ocupado en esa franja horaria. | El sistema rechaza el registro e informa el cruce. |
| 6 | Registrar una sesión desde un usuario sin rol de tutor o coordinador. | El sistema rechaza la operación. |
| 7 | Consultar la oferta ordenada por día y hora. | Las sesiones aparecen en el orden correcto, verificado contra un resultado calculado manualmente. |
| 8 | Consultar la oferta filtrada por área. | Solo aparecen las sesiones del área seleccionada. |

# **Plan de trabajo**

La Tabla 6 presenta el cronograma propuesto. Las semanas se cuentan de jueves a miércoles a partir de la primera sustentación, y las fases de desarrollo del *backend* y del *frontend* se superponen parcialmente: la interfaz se construye inicialmente con datos simulados y se integra con el *backend* a medida que este avanza.  
**Tabla 6**  
*Cronograma de trabajo*

| Fase | Semana | Fechas (2026) | Actividades principales |
| ----- | :---: | ----- | ----- |
| 1\. Análisis | 1 | 24 – 30 sept. | Levantamiento de información y entendimiento del problema, de los flujos actuales de registro de tutorías y de los datos disponibles. |
| 2\. Formulación | 2 | 1 – 7 oct. | Diseño definitivo del modelo de datos, de la arquitectura y del alcance, a partir de los resultados del análisis. |
| 3\. Desarrollo del *backend* | 3 a 5 | 8 – 28 oct. | Implementación en Python de la lógica de negocio y de los algoritmos, de la API y de la base de datos SQL en entorno local. |
| 4\. Desarrollo del *frontend* | 4 a 6 | 15 oct. – 4 nov. | Implementación de la interfaz en React, primero con datos simulados y luego integrada con el *backend*. |
| 5\. Pruebas e integración | 7 | 5 – 11 nov. | Ejecución de los casos de validación y verificación del funcionamiento conjunto del sistema. |
| 6\. Cierre | 8 en adelante | 12 nov. – sustentación final | Ajustes finales, consolidación de la presentación y preparación de la sustentación. |

Según el cronograma, el sistema estará completo el 11 de noviembre, de modo que la fase de cierre absorbe la incertidumbre sobre la fecha de la tercera sustentación. Los entregables previstos para cada sustentación son los siguientes:

* **Primera (24 de septiembre de 2026):** propuesta del proyecto.  
* **Segunda (29 de octubre de 2026):** modelo de datos definitivo y núcleo lógico funcionando por consola, con sus validaciones y el ordenamiento de la oferta.  
* **Tercera (mediados o finales de noviembre, por confirmar):** sistema integrado con interfaz web y resultados de los casos de validación.

Requisito para el proyecto (en las funciones determinar los tipos de dato de ingreso y retorno).

# 

