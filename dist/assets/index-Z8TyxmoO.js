var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=[{id:1,titulo:`Hidrodinámica y Territorio`,subtitulo:`Semanas 1–10`,descripcion:`Estudia los fluidos en reposo y en movimiento aplicados al diseño de acueductos rurales comunitarios en tu región.`,emoji:`💧`,imagen:`https://images.unsplash.com/photo-1544458316-25fbba8648fc?q=80&w=1000&auto=format&fit=crop`,color:`#0ea5e9`,colorDark:`#0369a1`,gradient:`linear-gradient(135deg, #0ea5e9, #0369a1)`,contextoCSC:`La matriz hídrica colombiana y el acceso al agua en zonas rurales`,phet:[{nombre:`Bajo Presión`,url:`https://phet.colorado.edu/sims/html/under-pressure/latest/under-pressure_es.html`,emoji:`🔵`},{nombre:`Flotabilidad`,url:`https://phet.colorado.edu/sims/html/buoyancy/latest/buoyancy_es.html`,emoji:`🚢`},{nombre:`Flujo de Fluidos`,url:`https://phet.colorado.edu/sims/html/fluid-pressure-and-flow/latest/fluid-pressure-and-flow_es.html`,emoji:`🌊`}],semanas:[{numero:1,titulo:`La Hidrostática y el Agua`,sesionA:{titulo:`Presión hidrostática — La física del agua en reposo`,teoria:`
La **presión hidrostática** es la fuerza que ejerce un fluido en reposo sobre cualquier superficie con la que esté en contacto. Esta propiedad es fundamental para entender cómo funcionan los acueductos rurales en Colombia.

**Fórmula fundamental:**
$$P = \\rho \\cdot g \\cdot h$$

Donde:
- **P** = Presión (Pascales, Pa)
- **ρ** = Densidad del fluido (kg/m³) — Para agua: 1000 kg/m³
- **g** = Aceleración gravitacional (9.8 m/s²)
- **h** = Profundidad o altura de la columna de agua (m)

**Contexto territorial:** En muchas veredas de Colombia, el agua se capta en quebradas o ríos de montaña y se distribuye por gravedad. La altura del depósito sobre las casas determina la presión disponible en los grifos.

**Historia de la ciencia:** Blaise Pascal (1623–1662) formuló el principio que lleva su nombre: *"La presión aplicada a un fluido encerrado se transmite íntegramente a todos los puntos del fluido y a las paredes del recipiente"*.

**Conexión CSC:** ¿Por qué algunas comunidades rurales tienen mejor presión de agua que otras? ¿Cómo influye la geografía de tu municipio?`,preguntas:[`¿Qué sucede con la presión del agua a medida que una pipa sube a una montaña?`,`¿Por qué los tanques de acueducto se construyen en la parte alta de las colinas?`,`¿Cómo cambiaría la presión del agua si llenamos el tanque con aceite en lugar de agua?`]},sesionB:{phetIndex:0,objetivo:`Explorar cómo cambia la presión en función de la profundidad y la densidad del fluido`,hiemId:`p1-s1`}},{numero:2,titulo:`Principio de Pascal`,sesionA:{titulo:`El Principio de Pascal y sus aplicaciones`,teoria:`
El **Principio de Pascal** establece que cuando se aplica presión a un fluido confinado, esta se transmite íntegramente en todas las direcciones y a todas las partes del fluido.

**Aplicación tecnológica:** Los frenos hidráulicos, los elevadores hidráulicos de los talleres y las prensas industriales funcionan gracias a este principio.

**Ecuación del sistema hidráulico:**
$$\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$$

**Contexto colombiano:** Las bombas manuales de agua que se usan en zonas sin electricidad (como las zonas rurales de La Guajira) aplican el principio de Pascal para elevar el agua desde pozos subterráneos.

**Dato histórico:** Denis Papin (1647–1712) desarrolló el primer prototipo de máquina de vapor basándose en la presión de fluidos, lo que más tarde revolucionaría la industria mundial.`,preguntas:[`¿Cómo puede una persona levantar un carro usando solo la fuerza de su mano gracias a la hidráulica?`,`¿Qué pasaría si hubiera una burbuja de aire atrapada en el sistema de frenos de una bicicleta?`,`¿De qué manera se aplica el principio de Pascal en los sistemas de irrigación por goteo?`]},sesionB:{phetIndex:0,objetivo:`Verificar experimentalmente el Principio de Pascal usando el simulador de presión`,hiemId:`p1-s2`}},{numero:3,titulo:`Flotabilidad y Principio de Arquímedes`,sesionA:{titulo:`El Principio de Arquímedes — ¿Por qué flota?`,teoria:`
El **Principio de Arquímedes** establece que todo cuerpo sumergido en un fluido experimenta un empuje vertical hacia arriba igual al peso del fluido desplazado.

$$E = \\rho_{fluido} \\cdot g \\cdot V_{sumergido}$$

**Condiciones de flotabilidad:**
- Si **E > W** → El cuerpo flota
- Si **E = W** → El cuerpo queda en equilibrio
- Si **E < W** → El cuerpo se hunde

**Historia:** Arquímedes de Siracusa (287–212 a.C.) descubrió este principio al sumergirse en un baño. Según la leyenda, salió corriendo por las calles gritando "¡Eureka!" (¡lo encontré!).

**Aplicación local:** Las balsas de guadua que usan algunas comunidades del Pacífico colombiano para transportar mercancías aplican este principio. La densidad de la guadua (≈ 600 kg/m³) es menor que la del agua, lo que garantiza su flotabilidad.`,preguntas:[`¿Por qué los barcos de acero flotan si el acero es mucho más denso que el agua?`,`¿Cómo miden los agricultores la densidad del suelo usando el principio de Arquímedes?`,`¿Por qué es más fácil flotar en el mar que en un río?`]},sesionB:{phetIndex:1,objetivo:`Investigar la relación entre densidad, volumen sumergido y fuerza de empuje`,hiemId:`p1-s3`}},{numero:4,titulo:`Fluidos en Movimiento`,sesionA:{titulo:`Hidrodinámica — La física del agua que fluye`,teoria:`
La **hidrodinámica** estudia el movimiento de los fluidos. Cuando el agua fluye por una tubería, su comportamiento está gobernado por la ecuación de continuidad y el principio de Bernoulli.

**Ecuación de Continuidad** (conservación de masa):
$$A_1 \\cdot v_1 = A_2 \\cdot v_2$$

Esto explica por qué el agua sale más rápido de una manguera cuando tapas parte de su salida con el dedo.

**Tipos de flujo:**
- **Laminar:** Las capas de fluido se mueven paralelas sin mezclarse (agua en calma)
- **Turbulento:** El fluido se mueve de forma caótica (rápidos y cascadas)

**Número de Reynolds:** Determina si el flujo es laminar o turbulento
$$Re = \\frac{\\rho \\cdot v \\cdot D}{\\mu}$$

**Aplicación local:** Los acueductos veredales de Colombia deben diseñarse para mantener flujo laminar en las tuberías para evitar erosión y pérdida de presión.`,preguntas:[`¿Por qué el agua de un río fluye más rápido en las zonas estrechas?`,`¿Qué tipo de flujo es más eficiente para transportar agua en acueductos: laminar o turbulento?`,`¿Cómo afecta la rugosidad interna de la tubería al flujo del agua?`]},sesionB:{phetIndex:2,objetivo:`Explorar la relación entre el área de la tubería y la velocidad del fluido`,hiemId:`p1-s4`}},{numero:5,titulo:`Ecuación de Bernoulli`,sesionA:{titulo:`Bernoulli — La energía de los fluidos`,teoria:`
La **Ecuación de Bernoulli** es una de las más importantes de la física clásica. Establece que en un fluido ideal en movimiento, la suma de la presión, la energía cinética y la energía potencial por unidad de volumen es constante.

$$P + \\frac{1}{2}\\rho v^2 + \\rho g h = constante$$

**Interpretación física:** Donde el fluido va más rápido, hay menos presión. ¡Esto explica cómo vuelan los aviones!

**Daniel Bernoulli** (1700–1782), matemático suizo, publicó esta relación en su obra "Hydrodynamica" en 1738.

**Aplicaciones cotidianas:**
- **Aerodinámica:** El perfil alar de los aviones crea diferencia de velocidades para generar sustentación
- **Tuberías Venturi:** Usadas para medir el caudal de agua en acueductos y sistemas industriales
- **Aspersores:** Los sistemas de riego por aspersión usan la presión diferencial para distribuir el agua
- **Atomizadores:** Los perfumes y pinturas en spray aprovechan el efecto Bernoulli`,preguntas:[`¿Por qué las dunas de arena no se forman en la parte más estrecha de un río?`,`¿Cómo usa Bernoulli un arquitecto al diseñar la ventilación natural de una casa rural?`,`¿De qué manera el efecto Venturi puede servir para medir el agua que consume una vereda?`]},sesionB:{phetIndex:2,objetivo:`Verificar la ecuación de Bernoulli midiendo velocidad y presión en distintas secciones`,hiemId:`p1-s5`}},{numero:6,titulo:`Viscosidad y Fluidos Reales`,sesionA:{titulo:`Viscosidad — La resistencia interna de los fluidos`,teoria:`
La **viscosidad** es la resistencia que opone un fluido a fluir. Es la "fricción interna" entre las capas del fluido.

**Ley de Stokes:**
$$F_{viscosa} = 6\\pi \\eta r v$$

Donde η es el coeficiente de viscosidad (Pa·s), r el radio de la partícula y v su velocidad.

**Viscosidades comparativas:**
- Agua (20°C): η = 1.0 × 10⁻³ Pa·s
- Aceite de motor: η ≈ 0.1–0.3 Pa·s
- Miel: η ≈ 2–10 Pa·s
- Asfalto: η ≈ 10⁸ Pa·s

**Contexto MEAEF:** La viscosidad del petróleo crudo varía con la temperatura, lo que tiene implicaciones directas en el transporte por oleoductos en Colombia (Oleoducto Colombia, Trasandino).

**Fluidos no-newtonianos:** La maicena disuelta en agua es un fluido no-newtoniano: si la golpeas con fuerza, se comporta como sólido, pero si la manipulas lentamente, fluye.`,preguntas:[`¿Por qué el aceite de cocina fluye más despacio que el agua a temperatura ambiente?`,`¿Cómo cambia la viscosidad del petróleo con la temperatura y qué implicaciones tiene esto para los oleoductos?`,`¿Por qué algunos alimentos (como la salsa de tomate) son más fáciles de sacar del frasco si lo golpeas?`]},sesionB:{phetIndex:1,objetivo:`Comparar el comportamiento de fluidos de diferente densidad y analizar su flotabilidad`,hiemId:`p1-s6`}},{numero:7,titulo:`Fenómenos de Superficie`,sesionA:{titulo:`Tensión superficial y capilaridad`,teoria:`
La **tensión superficial** es la propiedad de la superficie de un líquido de contraerse para ocupar el menor área posible, como consecuencia de la cohesión entre moléculas.

$$\\gamma = \\frac{F}{L}$$

La **capilaridad** es el ascenso o descenso de líquidos en tubos de pequeño diámetro, resultado del balance entre adhesión (líquido-sólido) y cohesión (líquido-líquido).

**Ecuación de Jurin:**
$$h = \\frac{2\\gamma \\cos\\theta}{\\rho g r}$$

**Aplicaciones ecosistémicas:**
- El suelo absorbe el agua de lluvia por capilaridad — fundamental para la agricultura colombiana
- Las plantas transportan agua desde las raíces hasta las hojas por capilaridad (xilema)
- Los insectos acuáticos como el escarabajo del agua caminan sobre la superficie del agua gracias a la tensión superficial

**Contexto local:** La absorción de agua por la tierra está directamente relacionada con el fenómeno de El Niño y La Niña, que afecta los ciclos hídricos colombianos.`,preguntas:[`¿Por qué una aguja de acero puede flotar sobre el agua si la colocas con cuidado?`,`¿Cómo usan las plantas la capilaridad para sobrevivir durante las sequías?`,`¿De qué manera la tensión superficial afecta la eficiencia de los sistemas de riego por goteo?`]},sesionB:{phetIndex:0,objetivo:`Investigar los efectos de la presión en fluidos a diferentes alturas`,hiemId:`p1-s7`}},{numero:8,titulo:`Caudal y Diseño de Acueductos`,sesionA:{titulo:`Diseño de sistemas hídricos rurales`,teoria:`
El **caudal** (Q) es el volumen de fluido que pasa por una sección transversal por unidad de tiempo.

$$Q = A \\cdot v \\quad [m^3/s]$$

**Diseño de un acueducto veredal:**

Un sistema de acueducto por gravedad tiene componentes clave:
1. **Bocatoma:** Captura el agua de la fuente (río, quebrada)
2. **Desarenador:** Elimina partículas sólidas
3. **Tanque de almacenamiento:** Regula el suministro
4. **Red de distribución:** Lleva el agua a cada hogar

**Cálculo de necesidades hídrica:**
- Consumo mínimo por persona: 50 L/día (norma OMS)
- Para una vereda de 200 personas: Q_mín = 200 × 50 L/día ÷ 86400 s = 0.116 L/s

**Proyecto STEM:** Los Guardianes del Sistema diseñarán el acueducto de una vereda ficticia de 250 habitantes ubicada a 1200 m de la fuente de agua y con un desnivel de 80 metros.`,preguntas:[`¿Cuántos litros por segundo necesita un acueducto para abastecer a tu vereda o barrio?`,`¿Qué factores se deben considerar al elegir el diámetro de las tuberías de distribución?`,`¿Cómo afecta la calidad del agua a la salud de una comunidad y qué pueden hacer para mejorarla?`]},sesionB:{phetIndex:2,objetivo:`Calcular el caudal óptimo para abastecer a una comunidad usando el simulador de flujo`,hiemId:`p1-s8`}},{numero:9,titulo:`Crisis Hídrica y Cambio Climático`,sesionA:{titulo:`El agua en Colombia — riqueza y amenazas`,teoria:`
Colombia es el **sexto país más rico en agua dulce del mundo**, con el 10% de las reservas de agua dulce del planeta. Sin embargo, paradójicamente, millones de colombianos no tienen acceso garantizado al agua potable.

**¿Por qué esta paradoja?**
- Distribución geográfica desigual (80% del agua está en el Amazonas y la Orinoquía)
- Degradación de páramos y humedales
- Contaminación de fuentes hídricas por minería y agroindustria
- Impactos del cambio climático (El Niño causa sequías severas)

**El Fenómeno del Niño y Colombia:**
Cuando el Pacífico tropical se calienta (El Niño), Colombia experimenta:
- Reducción de lluvias en la región Andina y Caribe
- Disminución de caudales en ríos y embalses
- Crisis en la generación de energía hidroeléctrica (Colombia genera el 70% de su electricidad así)

**Huella hídrica:** El agua que se usa para producir los bienes que consumimos:
- 1 kg de carne de res: 15.400 litros
- 1 kg de arroz: 1.670 litros
- 1 taza de café: 140 litros (Colombia es el 3er productor mundial)`,preguntas:[`¿Por qué Colombia, siendo tan rica en agua, tiene problemas de abastecimiento en muchas regiones?`,`¿Qué acciones concretas puede tomar tu comunidad para conservar las fuentes de agua?`,`¿Cómo afecta el cultivo de café, cacao o arroz a la disponibilidad de agua en tu región?`]},sesionB:{phetIndex:0,objetivo:`Modelar cómo la presión del agua cambia con la disponibilidad del recurso hídrico`,hiemId:`p1-s9`}},{numero:10,titulo:`Proyecto ABP — Acueducto Veredal`,sesionA:{titulo:`Presentación del Proyecto ABP — Guardianes del Agua`,teoria:`
## Proyecto Integrador: "Acueducto para la Vereda Los Pinos"

**Escenario:** La vereda Los Pinos (300 habitantes) en el municipio de Planeta Rica, Córdoba, perdió su acueducto en la última temporada de lluvias. Como ingenieros del equipo "Guardianes del Sistema", deben diseñar un nuevo sistema.

**Datos del territorio:**
- Fuente hídrica: Quebrada El Naranjal, caudal mínimo: 8 L/s
- Distancia: 2.8 km desde la bocatoma al centro poblado
- Desnivel: +95 m (la fuente está más alta que las viviendas)
- Número de viviendas: 72 (promedio 4.2 personas por hogar)
- Acceso a energía eléctrica: Solo 4 horas al día (generador comunitario)

**Roles del equipo Guardianes del Sistema:**
- 🔧 **Ingeniero/a de Planta:** Calcula diámetros de tuberías, caudales y presiones
- 📊 **Científico/a de Datos:** Analiza datos de precipitación y calidad del agua
- 🌿 **Especialista Ambiental:** Evalúa impacto ecosistémico de la captación
- 📋 **Director/a de Regulación:** Verifica normas del RAS (Reglamento Agua y Saneamiento)

**Entregable final:** Informe técnico con esquema del sistema, cálculos hidráulicos y análisis de impacto ambiental.`,preguntas:[`¿Cuál es el caudal mínimo necesario para abastecer la vereda Los Pinos con el estándar de 50 L/persona/día?`,`¿Qué diámetro de tubería recomendarías para minimizar pérdidas de carga en los 2.8 km?`,`¿Qué medidas ambientales propondrías para proteger la quebrada El Naranjal?`]},sesionB:{phetIndex:2,objetivo:`Simular el sistema de distribución del acueducto y validar los cálculos del equipo`,hiemId:`p1-s10`}}]},{id:2,titulo:`Termodinámica y Clima`,subtitulo:`Semanas 11–20`,descripcion:`Explora las leyes de la termodinámica y su relación con el balance radiativo terrestre, el cambio climático y la eficiencia de los sistemas energéticos.`,emoji:`🌡️`,imagen:`https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop`,color:`#f97316`,colorDark:`#c2410c`,gradient:`linear-gradient(135deg, #f97316, #c2410c)`,contextoCSC:`El cambio climático y la transición energética en Colombia`,phet:[{nombre:`Estados de la Materia`,url:`https://phet.colorado.edu/sims/html/states-of-matter/latest/states-of-matter_es.html`,emoji:`🧪`},{nombre:`Formas de Energía`,url:`https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_es.html`,emoji:`⚡`},{nombre:`Propiedades de los Gases`,url:`https://phet.colorado.edu/sims/html/gas-properties/latest/gas-properties_es.html`,emoji:`💨`}],semanas:[{numero:1,titulo:`Temperatura y Calor`,sesionA:{titulo:`La diferencia entre temperatura y calor`,teoria:`
Aunque en el lenguaje cotidiano usamos temperatura y calor como sinónimos, en física son conceptos fundamentalmente distintos.

**Temperatura:** Medida del movimiento promedio de las moléculas de un cuerpo. Es una propiedad del sistema.
- Escala Celsius: basada en el punto de fusión (0°C) y ebullición (100°C) del agua
- Escala Kelvin: temperatura absoluta, 0 K = -273.15°C (cero absoluto)
  $$T(K) = T(°C) + 273.15$$

**Calor (Q):** Energía térmica en tránsito entre dos cuerpos por diferencia de temperatura. Es un proceso, no una propiedad.
$$Q = m \\cdot c \\cdot \\Delta T$$

Donde **c** es el calor específico (J/kg·°C):
- Agua: c = 4186 J/kg·°C (el más alto de los líquidos comunes)
- Hierro: c = 450 J/kg·°C
- Tierra seca: c ≈ 800 J/kg·°C

**¿Por qué el agua tiene calor específico tan alto?** Esta propiedad hace que los océanos y cuerpos de agua regulen el clima planetario, absorbiendo calor en verano y liberándolo en invierno.`,preguntas:[`¿Por qué el mar tarda más en calentarse que la arena de la playa bajo el mismo sol?`,`¿Cuánta energía (en joules) se necesita para calentar el agua de una ducha (15 litros) de 18°C a 38°C?`,`¿Por qué las ciudades costeras de Colombia tienen temperaturas más estables que las ciudades del interior?`]},sesionB:{phetIndex:0,objetivo:`Explorar cómo el movimiento molecular se relaciona con la temperatura en diferentes estados`,hiemId:`p2-s1`}},{numero:2,titulo:`Primera Ley de la Termodinámica`,sesionA:{titulo:`Conservación de la energía — La Primera Ley`,teoria:`
La **Primera Ley de la Termodinámica** es la conservación de la energía aplicada a sistemas termodinámicos:

$$\\Delta U = Q - W$$

Donde:
- **ΔU** = Variación de la energía interna del sistema
- **Q** = Calor absorbido por el sistema (+) o cedido (-)
- **W** = Trabajo realizado por el sistema (+) o sobre él (-)

**Procesos termodinámicos:**
| Proceso | Condición | Relación |
|---------|-----------|---------|
| Isocórico | V = cte | W=0, ΔU=Q |
| Isobárico | P = cte | Q=ΔU+PΔV |
| Isotérmico | T = cte | ΔU=0, Q=W |
| Adiabático | Q = 0 | ΔU=-W |

**Aplicación climática:** La atmósfera terrestre funciona como un sistema termodinámico. El calor solar que entra (Q) debe balancearse con el calor que la Tierra irradia al espacio. El efecto invernadero altera este balance.`,preguntas:[`¿Qué le sucede a la temperatura del aire cuando sube a una montaña (proceso adiabático)?`,`¿Por qué los nevados colombianos como el del Ruiz están retrocediendo? ¿Qué tiene que ver la Primera Ley?`,`¿Cómo funciona una nevera en términos de la Primera Ley de la Termodinámica?`]},sesionB:{phetIndex:1,objetivo:`Rastrear la transformación de energía entre calor, trabajo y energía interna`,hiemId:`p2-s2`}},{numero:3,titulo:`Segunda Ley y Entropía`,sesionA:{titulo:`La Segunda Ley — El sentido del tiempo`,teoria:`
La **Segunda Ley de la Termodinámica** establece que el calor fluye espontáneamente de un cuerpo más caliente a uno más frío, nunca al revés. Introduce el concepto de **entropía (S)**, que mide el desorden de un sistema.

$$\\Delta S \\geq \\frac{Q}{T}$$

**Significado profundo:** La entropía siempre aumenta en procesos naturales (irreversibles). Esta es la razón por la que el tiempo tiene una dirección: el pasado tiene menor entropía que el futuro.

**Rendimiento máximo — Ciclo de Carnot:**
$$\\eta_{Carnot} = 1 - \\frac{T_{fría}}{T_{caliente}}$$

Ninguna máquina real puede superar este rendimiento teórico máximo.

**Crisis climática y entropía:** El cambio climático es, en cierto sentido, un problema de gestión de la entropía: estamos liberando millones de años de energía almacenada en combustibles fósiles en apenas 200 años, aumentando el desorden (entropía) del sistema climático global.`,preguntas:[`¿Por qué es imposible construir una máquina que convierta el 100% del calor en trabajo?`,`¿Qué tiene que ver la entropía con el deterioro de los ecosistemas naturales?`,`¿Por qué es más eficiente una central termoeléctrica moderna que una de hace 50 años?`]},sesionB:{phetIndex:2,objetivo:`Analizar la relación entre presión, volumen y temperatura en procesos termodinámicos`,hiemId:`p2-s3`}},{numero:4,titulo:`Gases Ideales`,sesionA:{titulo:`La Ley del Gas Ideal`,teoria:`
Un **gas ideal** es un modelo teórico de gas cuyos átomos o moléculas no interactúan entre sí y ocupan un volumen despreciable.

**Ley del Gas Ideal:**
$$PV = nRT$$

Donde:
- **P** = Presión (Pa)
- **V** = Volumen (m³)
- **n** = Número de moles
- **R** = Constante de los gases = 8.314 J/(mol·K)
- **T** = Temperatura (K)

**Leyes derivadas:**
- **Ley de Boyle** (T cte): $P_1V_1 = P_2V_2$
- **Ley de Charles** (P cte): $V_1/T_1 = V_2/T_2$
- **Ley de Gay-Lussac** (V cte): $P_1/T_1 = P_2/T_2$

**Aplicación ambiental:** Los gases de efecto invernadero (CO₂, CH₄, N₂O) en la atmósfera siguen aproximadamente las leyes de los gases ideales. El aumento de CO₂ de 280 ppm (preindustrial) a 421 ppm (2024) está cambiando el balance térmico del planeta.`,preguntas:[`¿Por qué los neumáticos de los carros se deben revisar a la misma temperatura para obtener lecturas confiables?`,`¿Cómo cambia la presión en un cilindro de gas cuando se calienta al sol directo?`,`¿Qué volumen ocupa 1 mol de CO₂ a condiciones normales (0°C, 1 atm)?`]},sesionB:{phetIndex:2,objetivo:`Verificar las leyes de Boyle, Charles y Gay-Lussac experimentalmente`,hiemId:`p2-s4`}},{numero:5,titulo:`Balance Radiativo Terrestre`,sesionA:{titulo:`El clima como sistema termodinámico`,teoria:`
El **balance radiativo terrestre** es el equilibrio entre la energía solar que entra a la Tierra y la energía infrarroja que la Tierra emite al espacio.

**Constante solar:** La Tierra recibe aproximadamente 1361 W/m² de la radiación solar. Como la Tierra es una esfera, en promedio recibe:
$$Q_{entrada} = \\frac{S(1-A)}{4} \\approx 240 \\text{ W/m}^2$$

Donde **A** = albedo (fracción reflejada) ≈ 0.30

**La Ley de Stefan-Boltzmann** determina cuánto emite la Tierra:
$$P = \\varepsilon \\sigma T^4$$

Donde σ = 5.67 × 10⁻⁸ W/m²·K⁴

**Temperatura de equilibrio sin atmósfera:** T ≈ -18°C
**Temperatura real (con efecto invernadero):** T ≈ +15°C

**Conclusión:** El efecto invernadero natural nos da 33°C de temperatura adicional. El problema actual es que estamos amplificando artificialmente este efecto.`,preguntas:[`¿Qué pasaría con la temperatura de la Tierra si el albedo polar aumentara por más hielo ártico?`,`¿Por qué las ciudades son más calientes que el campo (isla de calor urbano)?`,`¿Cómo afecta la deforestación en el Amazonas al balance radiativo de Colombia?`]},sesionB:{phetIndex:1,objetivo:`Modelar el flujo de energía en un sistema cerrado similar al efecto invernadero`,hiemId:`p2-s5`}},{numero:6,titulo:`Transferencia de Calor`,sesionA:{titulo:`Conducción, Convección y Radiación`,teoria:`Los tres mecanismos de transferencia de calor son fundamentales para entender el clima y el diseño de sistemas energéticos.

**1. Conducción:** Transferencia a través de contacto directo.
$$\\frac{Q}{t} = kA\\frac{\\Delta T}{d}$$
Donde k es la conductividad térmica del material.

**2. Convección:** Transferencia por movimiento de masas de fluido.
- **Natural:** El fluido más caliente sube y el frío baja (calefacción por radiadores)
- **Forzada:** Un ventilador o bomba mueve el fluido (sistemas HVAC)

**3. Radiación:** Transferencia mediante ondas electromagnéticas, sin necesidad de medio material.
$$P = \\varepsilon \\sigma A T^4$$

**Aplicación a la vivienda rural:** Las casas de zinc en el trópico se calientan enormemente porque el zinc tiene alta conductividad térmica y baja reflectividad. Las casas de bareque o tapia (materiales tradicionales) mantienen temperaturas más estables por su baja conductividad.`,preguntas:[`¿Por qué las casas de materiales tradicionales (tapia, bahareque) son más frescas que las de zinc o lata?`,`¿Cómo funciona un calentador solar de agua y qué mecanismos de transferencia de calor usa?`,`¿Qué estrategias de diseño bioclimático pueden mejorar la temperatura interior de una vivienda rural?`]},sesionB:{phetIndex:1,objetivo:`Identificar los tres mecanismos de transferencia de calor en situaciones cotidianas`,hiemId:`p2-s6`}},{numero:7,titulo:`Motores Térmicos`,sesionA:{titulo:`Cómo se convierte el calor en trabajo`,teoria:`Un **motor térmico** es una máquina que convierte energía térmica en trabajo mecánico.

**Componentes básicos:**
- **Fuente caliente** (Tₕ): Proporciona calor (quema de combustible, vapor, etc.)
- **Motor:** Convierte parte del calor en trabajo
- **Foco frío** (Tc): Absorbe el calor residual (ambiente)

**Rendimiento real:**
$$\\eta = \\frac{W}{Q_h} = 1 - \\frac{Q_c}{Q_h}$$

**Ciclo de Carnot** (máxima eficiencia teórica):
$$\\eta_{Carnot} = 1 - \\frac{T_c}{T_h}$$

**Ejemplo:** Una central termoeléctrica trabaja con vapor a 550°C y disipa calor al río a 25°C:
$$\\eta_{max} = 1 - \\frac{298K}{823K} \\approx 63.8\\%$$
Pero en realidad las centrales modernas logran ~40-45%.

**Colombia y la energía:** Colombia genera el 70% de su electricidad con hidroeléctricas (sin combustión), lo que la hace una de las matrices eléctricas más limpias de América Latina.`,preguntas:[`¿Por qué ningún motor de combustión interna puede aprovechar el 100% del calor del combustible?`,`¿Qué ventajas tiene la energía hidroeléctrica sobre una central termoeléctrica en términos de eficiencia?`,`¿Cómo afecta el fenómeno del Niño a la generación eléctrica en Colombia?`]},sesionB:{phetIndex:2,objetivo:`Analizar el ciclo de un gas ideal y calcular el trabajo neto producido`,hiemId:`p2-s7`}},{numero:8,titulo:`Refrigeración y Bombas de Calor`,sesionA:{titulo:`Invertir el ciclo termodinámico`,teoria:`Una **refrigeradora** o **bomba de calor** es un motor térmico operando en sentido inverso: usa trabajo para transferir calor del foco frío al caliente.

**Coeficiente de desempeño (COP):**
- Para refrigeración: $COP_R = \\frac{Q_c}{W}$
- Para calefacción: $COP_H = \\frac{Q_h}{W}$

**Refrigerantes y crisis ambiental:** Los CFC (clorofluorocarburos) usados como refrigerantes destruían la capa de ozono. El Protocolo de Montreal (1987) los eliminó gradualmente. Ahora se usan HFCs, pero estos son potentes gases de efecto invernadero.

**Refrigeración solar:** En regiones rurales sin red eléctrica, los sistemas de refrigeración solar por adsorción (que usan el calor del sol para producir frío) son una alternativa viable para conservar vacunas y alimentos.

**Dato colombiano:** En zonas cálidas de Colombia como el Caribe y el Valle del Cauca, los equipos de aire acondicionado representan hasta el 60% del consumo eléctrico.`,preguntas:[`¿Cómo puede el sol producir frío? ¿En qué principio termodinámico se basan los refrigeradores solares?`,`¿Por qué los gases refrigerantes modernos son un problema para el cambio climático?`,`¿Qué técnicas de enfriamiento natural (sin electricidad) son usadas en la arquitectura vernácula colombiana?`]},sesionB:{phetIndex:0,objetivo:`Analizar cambios de estado y los intercambios de energía en procesos de evaporación y condensación`,hiemId:`p2-s8`}},{numero:9,titulo:`Cambio Climático — La Física del Problema`,sesionA:{titulo:`Entendiendo el calentamiento global desde la física`,teoria:`El **cambio climático** es el mayor desafío de la humanidad en el siglo XXI, y la física nos da las herramientas para entenderlo y combatirlo.

**El efecto invernadero amplificado:**
Los gases de efecto invernadero (GEI) absorben radiación infrarroja emitida por la Tierra y la re-emiten en todas las direcciones, calentando la atmósfera.

**Principales GEI y su Potencial de Calentamiento Global (PCG-100 años):**
| Gas | PCG | Fuente Principal |
|-----|-----|----------------|
| CO₂ | 1 | Combustibles fósiles, deforestación |
| CH₄ | 28 | Ganadería, arrozales, basureros |
| N₂O | 265 | Fertilizantes, ganadería |
| SF₆ | 23.900 | Equipos eléctricos |

**Colombia es vulnerable:** A pesar de aportar <0.5% de las emisiones globales, Colombia es el 3er país más vulnerable del mundo al cambio climático (retroceso de glaciares, variabilidad del ENSO, pérdida de biodiversidad, sequías).`,preguntas:[`¿Por qué la ganadería extensiva colombiana es un factor importante en el cambio climático?`,`¿Cómo se relaciona el retroceso de los glaciares colombianos con la disponibilidad de agua?`,`¿Qué acciones a nivel individual, comunitario y nacional son más efectivas para reducir emisiones en Colombia?`]},sesionB:{phetIndex:1,objetivo:`Modelar el balance energético de un sistema con y sin efecto invernadero`,hiemId:`p2-s9`}},{numero:10,titulo:`Proyecto ABP — Auditoría Energética`,sesionA:{titulo:`Proyecto: Auditoría Energética de tu Institución`,teoria:`## Proyecto Integrador P2: "Cero Carbono — Auditoría Energética Escolar"

**Objetivo:** El equipo Guardianes del Sistema realizará una auditoría energética de la institución educativa para identificar oportunidades de ahorro de energía y reducción de emisiones de CO₂.

**Metodología:**
1. **Inventario de equipos:** Listar todos los equipos eléctricos con su potencia y horas de uso diario
2. **Cálculo de consumo:** $E = P \\cdot t$ (en kWh)
3. **Estimación de emisiones:** Para Colombia, el factor de emisión de la red eléctrica = 0.126 kg CO₂/kWh
4. **Análisis de eficiencia:** Identificar los equipos menos eficientes
5. **Propuesta de mejoras:** Cambio a LED, sensores de presencia, gestión de horarios

**Roles del equipo:**
- 🔧 **Ingeniero/a de Planta:** Mide potencias y calcula consumos
- 📊 **Científico/a de Datos:** Analiza los datos y crea gráficas
- 🌿 **Especialista Ambiental:** Calcula la huella de carbono y propone soluciones
- 📋 **Director/a de Regulación:** Verifica normas RETIE y políticas de eficiencia energética

**Entregable:** Informe de auditoría con plan de reducción de emisiones y análisis de retorno de inversión.`,preguntas:[`¿Cuánto CO₂ emite tu colegio al mes según el consumo eléctrico estimado?`,`¿Qué cambio simple tendría el mayor impacto en la reducción de emisiones de tu institución?`,`¿Cuánto tiempo tardaría en recuperarse la inversión de cambiar todas las luces a LED?`]},sesionB:{phetIndex:2,objetivo:`Calcular la energía ideal vs real de diferentes procesos termodinámicos en contextos energéticos`,hiemId:`p2-s10`}}]},{id:3,titulo:`Electromagnetismo y Soberanía`,subtitulo:`Semanas 21–30`,descripcion:`Domina los circuitos eléctricos, el electromagnetismo y la ley de Faraday para diseñar microrredes eléctricas en zonas no interconectadas.`,emoji:`⚡`,imagen:`https://images.unsplash.com/photo-1509395082400-2081491e0a73?q=80&w=1000&auto=format&fit=crop`,color:`#a855f7`,colorDark:`#7e22ce`,gradient:`linear-gradient(135deg, #a855f7, #7e22ce)`,contextoCSC:`Soberanía energética y zonas no interconectadas de Colombia`,phet:[{nombre:`Globos y Electricidad`,url:`https://phet.colorado.edu/sims/html/balloons-and-static-electricity/latest/balloons-and-static-electricity_es.html`,emoji:`🎈`},{nombre:`Cargas y Campos`,url:`https://phet.colorado.edu/sims/html/charges-and-fields/latest/charges-and-fields_es.html`,emoji:`🔌`},{nombre:`Kit de Circuitos CD`,url:`https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_es.html`,emoji:`💡`},{nombre:`Laboratorio de Faraday`,url:`https://phet.colorado.edu/sims/html/faradays-law/latest/faradays-law_es.html`,emoji:`🧲`}],semanas:[{numero:1,titulo:`Carga Eléctrica y Fuerza de Coulomb`,sesionA:{titulo:`El origen de la electricidad`,teoria:`La **carga eléctrica** es una propiedad fundamental de la materia. Existen dos tipos: positiva (protones) y negativa (electrones).

**Ley de Coulomb:**
$$F = k\\frac{q_1 q_2}{r^2}$$

Donde k = 8.99 × 10⁹ N·m²/C² (constante de Coulomb)

**Principio de superposición:** La fuerza eléctrica total sobre una carga es la suma vectorial de las fuerzas individuales de cada otra carga.

**La electricidad estática en la vida cotidiana:**
- Los rayos en las tormentas son descargas de electricidad estática a gran escala
- La película de plástico se adhiere a los alimentos por atracción electrostática
- Los colectores de polvo electrostáticos purifican el aire en fábricas

**Colombia y los rayos:** El municipio de Villavicencio (Meta) es uno de los lugares con mayor densidad de rayos en el mundo, con más de 250 tormentas eléctricas al año. Entender la electrostática es fundamental para el diseño de pararrayos.`,preguntas:[`¿Por qué tu cabello se eriza cuando usas un globo frotado contra él?`,`¿Cómo funciona un pararrayos y por qué protege un edificio de los rayos?`,`¿Qué relación existe entre la Ley de Coulomb y la Ley de Gravitación Universal de Newton?`]},sesionB:{phetIndex:0,objetivo:`Explorar las fuerzas de atracción y repulsión entre cargas eléctricas`,hiemId:`p3-s1`}},{numero:2,titulo:`Campo Eléctrico y Potencial`,sesionA:{titulo:`El campo eléctrico — la influencia a distancia`,teoria:`El **campo eléctrico** es una región del espacio en la que una carga experimenta una fuerza eléctrica. Fue introducido por Michael Faraday como una forma de visualizar la interacción eléctrica sin contacto.

$$\\vec{E} = \\frac{\\vec{F}}{q} = k\\frac{Q}{r^2}\\hat{r}$$

**Líneas de campo eléctrico:** Representación visual del campo. Salen de las cargas positivas y entran en las negativas.

**Potencial eléctrico (V):** Energía potencial por unidad de carga.
$$V = k\\frac{Q}{r}$$

**Diferencia de potencial = Voltaje:** Lo que mide un voltímetro.
$$\\Delta V = V_B - V_A = -\\int_A^B \\vec{E} \\cdot d\\vec{l}$$

**Aplicación al sistema nervioso:** Los impulsos nerviosos son señales eléctricas generadas por diferencias de potencial entre el interior y exterior de las neuronas (~70 mV en reposo). La física del campo eléctrico aplica ¡hasta en tu cerebro!`,preguntas:[`¿Por qué las líneas de campo eléctrico nunca se cruzan?`,`¿Cómo mide un electricista la diferencia de potencial (voltaje) entre dos puntos de una instalación?`,`¿Qué sucede con el campo eléctrico dentro de una jaula de Faraday y cuáles son sus aplicaciones?`]},sesionB:{phetIndex:1,objetivo:`Mapear el campo eléctrico y el potencial eléctrico alrededor de diferentes configuraciones de carga`,hiemId:`p3-s2`}},{numero:3,titulo:`Corriente y Circuitos Básicos`,sesionA:{titulo:`Corriente eléctrica y la Ley de Ohm`,teoria:`La **corriente eléctrica (I)** es el flujo de cargas eléctricas por unidad de tiempo.
$$I = \\frac{\\Delta Q}{\\Delta t} \\quad [Amperios = C/s]$$

**Ley de Ohm:**
$$V = I \\cdot R$$

Donde R es la resistencia eléctrica (Ohmios, Ω). Depende del material, longitud y sección transversal:
$$R = \\rho \\frac{L}{A}$$

**Circuitos en serie:**
$$R_{total} = R_1 + R_2 + ... + R_n$$
$$I_{total} = I_1 = I_2 = I_3$$ (misma corriente)

**Circuitos en paralelo:**
$$\\frac{1}{R_{total}} = \\frac{1}{R_1} + \\frac{1}{R_2} + ...$$
$$V_{total} = V_1 = V_2 = V_3$$ (mismo voltaje)

**Diseño eléctrico rural:** Las instalaciones eléctricas domiciliarias en zonas rurales de Colombia deben seguir el RETIE (Reglamento Técnico de Instalaciones Eléctricas). Los circuitos domésticos van en paralelo para que cada dispositivo opere a 120V independientemente.`,preguntas:[`¿Por qué los electrodomésticos en Colombia están diseñados para 120V y no para 220V como en Europa?`,`¿Qué pasa con la intensidad de la corriente cuando se conectan más bombillas en paralelo?`,`¿Cómo afecta la longitud y el diámetro de los cables a la resistencia de una instalación eléctrica rural?`]},sesionB:{phetIndex:2,objetivo:`Construir y analizar circuitos en serie y en paralelo, verificando la Ley de Ohm`,hiemId:`p3-s3`}},{numero:4,titulo:`Potencia y Energía Eléctrica`,sesionA:{titulo:`El costo de la electricidad`,teoria:`La **potencia eléctrica** es la tasa a la que se consume o produce energía eléctrica.

$$P = V \\cdot I = I^2 R = \\frac{V^2}{R} \\quad [Vatios = J/s]$$

**Energía eléctrica:**
$$E = P \\cdot t \\quad [kWh]$$

1 kWh = 3.6 × 10⁶ J

**El recibo de la luz:** La energía eléctrica se factura en kilowatt-hora (kWh). En Colombia, el precio promedio es de ~$800-900 pesos/kWh (estratos 1-2).

**Pérdida de calor en cables (efecto Joule):**
$$Q = I^2 R t$$

Esta es la razón por la que los cables se calientan cuando pasa mucha corriente y por qué las líneas de alta tensión transmiten electricidad a miles de voltios (menor I, menor pérdida).

**Subsidios y equidad energética:** En Colombia, los estratos 1, 2 y 3 reciben subsidio en la tarifa de energía. Los estratos 5 y 6 pagan una sobretasa que financia estos subsidios.`,preguntas:[`¿Cuánto cuesta al mes mantener un bombillo LED de 10W encendido 8 horas al día en Colombia?`,`¿Por qué las líneas de transmisión de energía operan a miles de voltios si las casas usan 120V?`,`¿Es justo el sistema de subsidios eléctricos por estratos en Colombia? ¿Qué alternativas propondrías?`]},sesionB:{phetIndex:2,objetivo:`Calcular la potencia consumida por diferentes componentes en un circuito real`,hiemId:`p3-s4`}},{numero:5,titulo:`Campo Magnético`,sesionA:{titulo:`El magnetismo — imanes y campos`,teoria:`El **campo magnético** (B) es generado por cargas en movimiento (corrientes eléctricas) o por materiales magnéticos. Se mide en Teslas (T).

**Fuerza magnética sobre una carga en movimiento (Fuerza de Lorentz):**
$$\\vec{F} = q\\vec{v} \\times \\vec{B}$$

**Fuerza sobre un conductor con corriente:**
$$\\vec{F} = I\\vec{L} \\times \\vec{B}$$

**Campo de un conductor recto** (Ley de Biot-Savart, caso simple):
$$B = \\frac{\\mu_0 I}{2\\pi r}$$

**El magnetismo terrestre:** La Tierra tiene un campo magnético generado por el movimiento del hierro fundido en su núcleo externo. Este campo nos protege del viento solar y permite la navegación con brújula.

**Aplicaciones tecnológicas:**
- Motores eléctricos: Convierten electricidad en movimiento usando la fuerza de Lorentz
- Generadores: Convierten movimiento en electricidad (principio de Faraday)
- IRM médica: Usa campos magnéticos de hasta 3 Tesla para imágenes del cuerpo`,preguntas:[`¿Por qué los polos iguales de dos imanes se repelen y los opuestos se atraen?`,`¿Cómo usa un motor eléctrico la interacción entre corriente y campo magnético para producir movimiento?`,`¿Por qué no existe un "monopolo magnético" (imán con solo un polo) a diferencia de la carga eléctrica?`]},sesionB:{phetIndex:3,objetivo:`Explorar el campo magnético generado por una corriente eléctrica`,hiemId:`p3-s5`}},{numero:6,titulo:`Inducción Electromagnética`,sesionA:{titulo:`La Ley de Faraday — generar electricidad`,teoria:`La **Ley de Faraday** es el principio detrás de todos los generadores eléctricos del mundo: un campo magnético variable genera una fuerza electromotriz (fem) inducida.

$$\\varepsilon = -N\\frac{d\\Phi_B}{dt}$$

Donde:
- **ε** = Fuerza electromotriz inducida (Voltios)
- **N** = Número de espiras de la bobina
- **ΦB** = Flujo magnético = B·A·cos(θ)

**Ley de Lenz:** La corriente inducida siempre se opone al cambio que la produce (signo negativo en la fórmula de Faraday).

**Michael Faraday** (1791–1867): Hijo de un herrero, sin educación formal en matemáticas, fue el genio experimental más grande de la física. Descubrió la inducción electromagnética en 1831, sentando las bases de toda la tecnología eléctrica moderna.

**Generadores hidroeléctricos colombianos:** En la represa de Itaipú (paraguayo-brasileña, la mayor del mundo), el agua mueve turbinas que giran bobinas dentro de campos magnéticos → generan electricidad por inducción de Faraday.`,preguntas:[`¿Cómo convierte la energía del agua que cae en electricidad una central hidroeléctrica como El Quimbo en Colombia?`,`¿Qué pasaría si girarías una bobina más rápido dentro de un campo magnético?`,`¿Cómo funciona el principio de inducción en un transformador de voltaje?`]},sesionB:{phetIndex:3,objetivo:`Verificar la Ley de Faraday: medir cómo cambia la FEM con la velocidad del imán`,hiemId:`p3-s6`}},{numero:7,titulo:`Corriente Alterna y Transformadores`,sesionA:{titulo:`CA vs CD — El debate de Tesla vs Edison`,teoria:`**Corriente Directa (CD):** La corriente fluye siempre en la misma dirección. Producida por baterías y paneles solares.

**Corriente Alterna (CA):** La corriente cambia de dirección periódicamente. Producida por generadores. En Colombia: 60 Hz (60 ciclos por segundo), 120V.

**¿Por qué CA ganó la "guerra de las corrientes"?**
Nikola Tesla (CA) vs Thomas Edison (CD) en la década de 1880. La CA ganó porque con transformadores se puede elevar el voltaje para transmitir electricidad eficientemente a largas distancias y luego reducirlo para uso doméstico.

**Transformadores — Ley de inducción aplicada:**
$$\\frac{V_2}{V_1} = \\frac{N_2}{N_1}$$

La red eléctrica colombiana transmite a 115.000 V y 230.000 V. Los transformadores de tu barrio la reducen a 13.200 V, y luego el transformador de la cuadra la lleva a 120/240 V.

**Contexto ZNI:** Las Zonas No Interconectadas (ZNI) de Colombia (Amazonía, Pacífico, Orinoquía) no están conectadas a la red nacional y usan principalmente generadores diésel, lo que las hace más contaminantes y costosas.`,preguntas:[`¿Por qué no podemos usar las baterías de los celulares directamente para alimentar los electrodomésticos de la casa?`,`¿Qué desventajas tiene depender de un generador diésel para la electricidad de una comunidad rural?`,`¿Cómo podría una microrred solar + baterías reemplazar al generador diésel en una vereda del Pacífico?`]},sesionB:{phetIndex:2,objetivo:`Diseñar un circuito de microrred que incluya fuente, almacenamiento y carga`,hiemId:`p3-s7`}},{numero:8,titulo:`Microrredes Eléctricas`,sesionA:{titulo:`La electricidad del futuro — microrredes renovables`,teoria:`Una **microrred** es un sistema eléctrico local que puede operar conectado a la red principal o de forma aislada ("isla").

**Componentes de una microrred solar:**
1. **Paneles fotovoltaicos:** Generan CD con luz solar
2. **Controlador de carga:** Regula la carga de las baterías
3. **Baterías:** Almacenan energía para la noche o días nublados
4. **Inversor:** Convierte CD → CA para los electrodomésticos
5. **Red de distribución:** Lleva la electricidad a los usuarios

**Dimensionamiento básico:**
- Paso 1: Calcular la demanda diaria (kWh/día)
- Paso 2: Determinar las horas de sol pico (HSP) de la región
- Paso 3: Paneles = Demanda / (HSP × eficiencia)
- Paso 4: Baterías = Demanda × días de autonomía

**La Guajira solar:** La Guajira tiene el mayor potencial solar de Colombia (≥5.5 kWh/m²/día) y también una de las mayores tasas de déficit eléctrico. El estado colombiano ha desarrollado el plan "Energía para la Gente" para electrificar 200.000 hogares rurales con sistemas solares.`,preguntas:[`¿Cuántos paneles solares necesitaría una vereda de 50 casas con un consumo promedio de 3 kWh/día por casa?`,`¿Qué ventajas tiene una microrred sobre tener cada casa su propio panel solar y batería?`,`¿Por qué La Guajira, siendo la región más soleada de Colombia, tiene también uno de los mayores déficits eléctricos?`]},sesionB:{phetIndex:2,objetivo:`Diseñar y simular una microrred para una comunidad de 10 viviendas`,hiemId:`p3-s8`}},{numero:9,titulo:`Soberanía Energética`,sesionA:{titulo:`Energía como derecho — la perspectiva de justicia energética`,teoria:`La **soberanía energética** es el derecho de los pueblos a decidir sobre sus propios sistemas energéticos: qué fuentes usar, cómo producirla y a qué costo.

**Pobreza energética en Colombia:**
- 1.6 millones de viviendas sin acceso a energía eléctrica (2022)
- Concentradas en ZNI: Chocó, Amazonas, Vichada, Guainía, La Guajira
- Las comunidades afro e indígenas son las más afectadas

**Dilemas de la transición energética:**
1. **Minería de litio:** Las baterías eléctricas necesitan litio. Colombia tiene reservas, pero su extracción puede dañar ecosistemas
2. **Eólica en La Guajira:** Los parques eólicos generan energía limpia, pero afectan el territorio wayúu y sus formas de vida
3. **Hidroeléctricas:** Limpias pero desplazan comunidades y afectan ríos

**La pregunta clave:** ¿Quién decide cómo se produce la energía? ¿Las empresas, el Estado o las comunidades?

**Perspectiva indígena:** Para el pueblo Wayúu, el viento (Jepirachi) es un ser espiritual, no un recurso explotable. La transición energética justa debe respetar estas cosmovisiones.`,preguntas:[`¿Tiene el Estado colombiano la obligación de garantizar el acceso a electricidad como un derecho fundamental?`,`¿Es posible hacer una transición energética que sea justa con las comunidades que históricamente han sido excluidas?`,`¿Cómo puede tu comunidad participar en las decisiones sobre cómo se produce la energía en tu territorio?`]},sesionB:{phetIndex:1,objetivo:`Analizar campos eléctricos en configuraciones que simulan líneas de transmisión`,hiemId:`p3-s9`}},{numero:10,titulo:`Proyecto ABP — Microrred Veredal`,sesionA:{titulo:`Proyecto: Microrred Solar para la Vereda El Progreso`,teoria:`## Proyecto Integrador P3: "Luz Propia — Microrred Solar Comunitaria"

**Escenario:** La vereda El Progreso (80 familias) en el departamento del Chocó lleva 5 años esperando ser conectada a la red nacional. El IPSE (Instituto de Planificación y Promoción de Soluciones Energéticas) les ha asignado un presupuesto de $500 millones para instalar un sistema de energía renovable.

**Datos del territorio:**
- Irradiación solar: 4.8 kWh/m²/día (promedio anual)
- Consumo estimado: 2.5 kWh/día por vivienda + 8 kWh para el centro de salud + 5 kWh para la escuela
- Conexión a red nacional: No disponible en los próximos 10 años
- Recursos hídricos: Quebrada El Platino con caudal de 45 L/s

**Roles del equipo:**
- 🔧 **Ingeniero/a de Planta:** Dimensiona paneles, baterías e inversor
- 📊 **Científico/a de Datos:** Analiza irradiación y demanda horaria
- 🌿 **Especialista Ambiental:** Evalúa impacto y propone normativa comunitaria
- 📋 **Director/a de Regulación:** Elabora el modelo de gobernanza comunitaria de la microrred

**Entregable:** Propuesta técnica, social y económica para la microrred, incluyendo modelo de tarifa solidaria.`,preguntas:[`¿Cuántos paneles de 400W necesita la vereda y cuánto espacio físico ocupan?`,`¿Es mejor optar por energía solar, mini-hidroeléctrica o una combinación? Justifica con cálculos.`,`¿Cómo se deben distribuir los costos de la microrred entre las familias de manera justa?`]},sesionB:{phetIndex:3,objetivo:`Simular la generación por inducción electromagnética para modelar una mini-hidro`,hiemId:`p3-s10`}}]},{id:4,titulo:`Física Moderna y Transición Energética`,subtitulo:`Semanas 31–40`,descripcion:`Descubre la naturaleza cuántica de la luz, el efecto fotoeléctrico y cómo las celdas solares transforman la física moderna en la tecnología de la transición energética justa.`,emoji:`☀️`,imagen:`https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1000&auto=format&fit=crop`,color:`#eab308`,colorDark:`#a16207`,gradient:`linear-gradient(135deg, #eab308, #a16207)`,contextoCSC:`El potencial solar de Colombia y la transición energética justa`,phet:[{nombre:`Efecto Fotoeléctrico`,url:`https://phet.colorado.edu/sims/html/photoelectric-effect/latest/photoelectric-effect_es.html`,emoji:`⚛️`},{nombre:`Kit de Circuitos CD`,url:`https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_es.html`,emoji:`🔋`}],semanas:[{numero:1,titulo:`La Naturaleza de la Luz`,sesionA:{titulo:`Onda o partícula — el gran debate de la física`,teoria:`La naturaleza de la luz fue uno de los debates más apasionantes de la historia de la física.

**Modelo ondulatorio (Huygens, Young, Maxwell):**
La luz es una onda electromagnética: oscilaciones de campos eléctrico y magnético que se propagan en el espacio.
$$c = \\lambda \\cdot f = 3 \\times 10^8 \\text{ m/s}$$

**Espectro electromagnético:**
- Rayos gamma < Rayos X < UV < Luz visible < IR < Microondas < Radio
- Luz visible: 380 nm (violeta) a 750 nm (rojo)

**El problema del cuerpo negro:** A finales del siglo XIX, la física clásica no podía explicar el espectro de radiación de los cuerpos calientes. Max Planck (1900) propuso una solución revolucionaria: la energía se emite en "paquetes" discretos llamados **cuantos**.

$$E = h \\cdot f$$
Donde **h** = 6.626 × 10⁻³⁴ J·s (Constante de Planck)

Esta fue la chispa que inició la revolución de la física cuántica.`,preguntas:[`¿Por qué el hierro al rojo vivo brilla en color naranja-rojo y no en azul?`,`¿Qué diferencia hay entre un láser y una bombilla común si ambos emiten luz?`,`¿Cómo podría usarse la radiación infrarroja para medir la temperatura de los paneles solares sin contacto?`]},sesionB:{phetIndex:0,objetivo:`Explorar el espectro de la luz y su relación con la energía de los fotones`,hiemId:`p4-s1`}},{numero:2,titulo:`Efecto Fotoeléctrico`,sesionA:{titulo:`Einstein y la revolución cuántica`,teoria:`El **efecto fotoeléctrico** es la emisión de electrones de un metal cuando este es iluminado con luz de frecuencia suficiente. Este fenómeno NO podía explicarse con la física clásica.

**La solución de Einstein (1905):** La luz está compuesta de partículas de energía llamadas **fotones**, cada uno con energía E = hf.

**Ecuación del efecto fotoeléctrico:**
$$E_k = hf - \\phi$$

Donde:
- **Ek** = Energía cinética máxima del electrón emitido
- **hf** = Energía del fotón
- **φ** = Función de trabajo del metal (energía mínima para liberar un electrón)

**Conclusiones revolucionarias:**
1. Si f < f₀ (frecuencia umbral): No hay emisión, sin importar la intensidad
2. Si f ≥ f₀: Hay emisión; más intensidad = más electrones, no más energéticos
3. La energía de los electrones depende de la frecuencia, no de la intensidad

**Premio Nobel 1921:** Albert Einstein recibió el Nobel NO por la Relatividad, sino por la explicación del efecto fotoeléctrico.

**Aplicación directa:** LAS CELDAS SOLARES FUNCIONAN GRACIAS AL EFECTO FOTOELÉCTRICO.`,preguntas:[`¿Por qué la luz ultravioleta puede liberar electrones de un metal pero la luz roja no, aunque sea más intensa?`,`¿Cómo demostró Einstein que la luz tiene propiedades de partícula usando el efecto fotoeléctrico?`,`¿Qué conexión directa existe entre el efecto fotoeléctrico que estudió Einstein y los paneles solares en tu techo?`]},sesionB:{phetIndex:0,objetivo:`Verificar experimentalmente las predicciones de Einstein sobre el efecto fotoeléctrico`,hiemId:`p4-s2`}},{numero:3,titulo:`Dualidad Onda-Partícula`,sesionA:{titulo:`La paradoja central de la física cuántica`,teoria:`La **dualidad onda-partícula** es una de las propiedades más desconcertantes de la mecánica cuántica: la luz (y la materia) se comporta a veces como onda y a veces como partícula, dependiendo del experimento.

**Experimento de la doble rendija (Young):**
Cuando se envían electrones uno a uno a través de dos rendijas, forman un patrón de interferencia (¡de onda!), aunque son partículas.

**Longitud de onda de de Broglie:**
$$\\lambda = \\frac{h}{p} = \\frac{h}{mv}$$

Cualquier partícula con masa tiene una longitud de onda asociada. Para los objetos cotidianos, λ es tan pequeña que es indetectable; pero para electrones, ¡es significativa!

**Principio de incertidumbre de Heisenberg:**
$$\\Delta x \\cdot \\Delta p \\geq \\frac{\\hbar}{2}$$

Es imposible conocer simultáneamente con precisión ilimitada la posición y el momento de una partícula cuántica. No es un problema de medición: ¡es una propiedad fundamental de la realidad!

**Interpretación filosófica:** La física cuántica nos obliga a repensar conceptos fundamentales como "realidad", "determinismo" y "observación".`,preguntas:[`¿Cómo puede algo ser onda y partícula al mismo tiempo? ¿Qué significa eso para nuestra visión de la realidad?`,`¿Por qué los objetos del mundo cotidiano no muestran comportamiento cuántico?`,`¿Qué implicaciones tiene el principio de incertidumbre para la idea de que el futuro es predecible?`]},sesionB:{phetIndex:0,objetivo:`Analizar cómo varía la corriente fotoeléctrica con la frecuencia e intensidad de la luz`,hiemId:`p4-s3`}},{numero:4,titulo:`Estructura del Átomo`,sesionA:{titulo:`Del modelo de Bohr a la mecánica cuántica`,teoria:`**Modelo de Bohr (1913):** Los electrones orbitan el núcleo en órbitas circulares de energía cuantizada.

**Niveles de energía del hidrógeno:**
$$E_n = -\\frac{13.6 \\text{ eV}}{n^2}$$

Cuando un electrón salta de un nivel superior (n₂) a uno inferior (n₁), emite un fotón con:
$$E_{fotón} = E_{n_2} - E_{n_1} = hf$$

**Modelo cuántico moderno (Schrödinger, 1926):** Los electrones no tienen órbitas definidas, sino **orbitales**: regiones de probabilidad donde es más probable encontrarlos.

**Números cuánticos:**
- n: principal (tamaño)
- l: azimutal (forma)
- m: magnético (orientación)
- s: spin (rotación intrínseca)

**Principio de exclusión de Pauli:** No pueden existir dos electrones en el mismo átomo con los mismos cuatro números cuánticos.

**Aplicación a la tecnología solar:** La estructura de bandas de energía del silicio (semiconductor) es consecuencia directa de la mecánica cuántica. Entender los orbitales electrónicos es fundamental para diseñar células solares más eficientes.`,preguntas:[`¿Por qué cada elemento químico emite luz de colores específicos cuando se calienta?`,`¿Cómo explica la mecánica cuántica por qué el carbono puede formar tantos compuestos orgánicos diferentes?`,`¿Qué propiedad cuántica del silicio lo hace tan útil para la fabricación de semiconductores y paneles solares?`]},sesionB:{phetIndex:0,objetivo:`Relacionar las frecuencias de luz emitidas con las transiciones entre niveles de energía`,hiemId:`p4-s4`}},{numero:5,titulo:`Semiconductores y Unión P-N`,sesionA:{titulo:`La física del silicio — la base de la era digital y solar`,teoria:`Un **semiconductor** es un material con conductividad eléctrica intermedia entre conductores (metales) y aislantes. El silicio (Si) es el más importante.

**Bandas de energía:**
- **Banda de valencia:** Electrones ligados a los átomos
- **Banda de conducción:** Electrones libres para conducir
- **Brecha de energía (Band Gap):** Silicio: Eg = 1.12 eV — ¡exactamente ideal para absorber la luz solar!

**Dopaje de semiconductores:**
- **Tipo N:** Se añade fósforo (5 electrones de valencia) → electrones extra → conduce por electrones
- **Tipo P:** Se añade boro (3 electrones de valencia) → "huecos" (ausencia de electrón) → conduce por huecos

**Unión P-N (Diodo):** Al juntar materiales P y N, se forma un campo eléctrico interno en la zona de unión que solo permite el flujo de corriente en una dirección (rectificador).

**La unión P-N es el corazón de:**
- LEDs (diodos emisores de luz)
- Paneles solares (efecto fotovoltaico)
- Transistores (base de todos los circuitos digitales)
- Chips de computadora`,preguntas:[`¿Por qué el silicio es el material preferido para los paneles solares y no el carbono (diamante) que tiene banda de energía similar?`,`¿Cómo funciona un LED al revés? ¿Puede generar electricidad con la luz?`,`¿Qué pasaría si el Band Gap del silicio fuera el doble: 2.24 eV?`]},sesionB:{phetIndex:1,objetivo:`Modelar el circuito de una celda solar y analizar su curva I-V`,hiemId:`p4-s5`}},{numero:6,titulo:`Celdas Solares Fotovoltaicas`,sesionA:{titulo:`De la física cuántica al panel solar`,teoria:`Una **celda solar fotovoltaica** convierte directamente la energía de la luz solar en electricidad mediante el efecto fotovoltaico (primo del efecto fotoeléctrico).

**Proceso en 4 pasos:**
1. **Absorción:** Un fotón con E ≥ Eg es absorbido por el silicio, creando un par electrón-hueco
2. **Separación:** El campo eléctrico de la unión P-N separa el par electrón-hueco
3. **Colección:** Los electrones fluyen por el circuito externo generando corriente
4. **Recombinación:** Los electrones se recombinan con los huecos completando el circuito

**Parámetros clave de una celda solar:**
- **Voc** (Voltaje de circuito abierto): ~0.6 V por celda
- **Isc** (Corriente de cortocircuito): depende del área y la irradiación
- **Factor de llenado (FF):** Indica la calidad de la celda (ideal ≈ 1)
- **Eficiencia (η):** Porcentaje de la energía solar convertida en eléctrica
  - Silicio monocristalino: 20–24%
  - Silicio policristalino: 16–20%
  - Perovskita (nueva tecnología): hasta 31%

**Curva I-V:** La característica más importante de una celda solar — describe su comportamiento en todos los puntos de operación.`,preguntas:[`¿Por qué no toda la luz solar puede ser convertida en electricidad por una celda de silicio?`,`¿Cuántas celdas solares de 0.6V necesitas en serie para cargar un celular que necesita 5V?`,`¿Por qué las nuevas celdas de perovskita, aunque más eficientes, aún no reemplazan al silicio en el mercado?`]},sesionB:{phetIndex:1,objetivo:`Construir un sistema fotovoltaico básico y calcular su potencia de salida`,hiemId:`p4-s6`}},{numero:7,titulo:`Potencial Solar de Colombia`,sesionA:{titulo:`Colombia: un gigante solar dormido`,teoria:`Colombia tiene uno de los mayores potenciales solares de América Latina, pero lo ha aprovechado muy poco.

**Datos del potencial solar colombiano:**
- Irradiación promedio nacional: 4.0–5.5 kWh/m²/día
- Zonas de mayor potencial: La Guajira (6.0+), Caribe, Llanos Orientales
- Comparativo: Alemania (líder mundial en solar) tiene apenas 3.0 kWh/m²/día

**Capacidad instalada de solar en Colombia (2023):**
- Total: ~1.2 GW (apenas el 2% de la capacidad total)
- Meta gobierno (2026): 12 GW en renovables no convencionales

**Barreras para el despegue solar:**
1. Histórica dependencia hidroeléctrica (funciona bien en años sin El Niño)
2. Falta de infraestructura de transmisión en zonas con mayor potencial
3. Costos iniciales de instalación (aunque han caído 90% desde 2010)
4. Trabas regulatorias para la generación distribuida

**Oportunidades:**
- Generación distribuida: hogares y empresas como productores
- Comunidades energéticas
- Agrovoltaica: paneles sobre cultivos (sombra + energía)
- Empleos verdes en instalación y mantenimiento`,preguntas:[`¿Por qué Alemania, que tiene mucho menos sol que Colombia, genera más energía solar?`,`¿Qué impacto tendría para tu región si el 50% de los hogares instalara paneles solares?`,`¿Qué políticas públicas propones para acelerar la adopción de energía solar en Colombia?`]},sesionB:{phetIndex:0,objetivo:`Calcular cuántos fotones y cuánta energía recibe 1 m² de panel solar en La Guajira por día`,hiemId:`p4-s7`}},{numero:8,titulo:`Tecnologías de Almacenamiento`,sesionA:{titulo:`El eslabón perdido: cómo guardar la energía solar`,teoria:`El mayor desafío de la energía solar es que el sol no siempre brilla. El **almacenamiento de energía** es el eslabón perdido para una transición energética completa.

**Tecnologías de almacenamiento:**

**1. Baterías de litio-ion:**
- Energía específica: 150–300 Wh/kg
- Ciclos de vida: 1000–5000
- Costo: ~$150/kWh y cayendo
- Principio: reacción electroquímica reversible

**2. Baterías de flujo (Vanadio):**
- Duración: 10.000+ ciclos
- Escala: ideal para comunidades
- Costo: más caro inicial, más económico a largo plazo

**3. Almacenamiento hidráulico por bombeo:**
- El más eficiente a gran escala (eficiencia ~80%)
- Se bombea agua cuesta arriba cuando hay exceso de energía y se genera al bajarla
- Colombia tiene excelente geografía para esto

**4. Hidrógeno verde:**
- La energía solar electroliza el agua → H₂
- El hidrógeno se almacena y quema cuando se necesita
- Muy prometedor pero aún caro

**Conexión territorial:** En La Guajira, se está explorando producir hidrógeno verde con energía solar y eólica para exportar a Europa, generando empleo y riqueza local.`,preguntas:[`¿Por qué el almacenamiento de energía es el principal reto técnico de las energías renovables?`,`¿Qué tipo de almacenamiento sería más adecuado para una comunidad rural de 100 familias en la cordillera?`,`¿Cuáles son los problemas ambientales y sociales asociados a la minería del litio para baterías?`]},sesionB:{phetIndex:1,objetivo:`Simular un sistema solar con almacenamiento y analizar la autonomía energética`,hiemId:`p4-s8`}},{numero:9,titulo:`Física Nuclear y Energía`,sesionA:{titulo:`La energía del núcleo atómico`,teoria:`La **energía nuclear** proviene de las fuerzas que mantienen unido el núcleo del átomo. Hay dos mecanismos:

**Fisión nuclear:** Un núcleo pesado (ej. U-235) se divide en dos núcleos más ligeros liberando energía.
$$^{235}_{92}U + n \\rightarrow ^{141}_{56}Ba + ^{92}_{36}Kr + 3n + E$$

**Fusión nuclear:** Dos núcleos ligeros (ej. H-2 y H-3) se unen para formar uno más pesado liberando mucha más energía.
$$^2_1H + ^3_1H \\rightarrow ^4_2He + n + 17.6 \\text{ MeV}$$

**La ecuación de Einstein** explica el origen de esta energía:
$$E = mc^2$$
La pequeña masa perdida (defecto de masa) se convierte en una enorme cantidad de energía (c = 3×10⁸ m/s).

**Energía de fusión:** El sol y todas las estrellas son reactores de fusión nuclear. Cada segundo, el sol convierte 600 millones de toneladas de hidrógeno en helio. La humanidad lleva décadas intentando reproducirlo (proyecto ITER en Francia, 2025).

**¿Debe Colombia considerar energía nuclear?** Un debate complejo que involucra física, política, economía y valores.`,preguntas:[`¿Por qué la fusión nuclear promete ser la fuente de energía definitiva pero aún no está disponible comercialmente?`,`¿Debería Colombia construir una planta de energía nuclear dado que tiene abundantes recursos de uranio?`,`¿En qué se diferencia una bomba atómica de una central nuclear si ambas usan fisión del uranio?`]},sesionB:{phetIndex:0,objetivo:`Calcular la energía liberada por el efecto fotoeléctrico y comparar con procesos nucleares`,hiemId:`p4-s9`}},{numero:10,titulo:`Proyecto ABP — Sistema Solar Territorial`,sesionA:{titulo:`Proyecto Final: Plan de Transición Energética Territorial`,teoria:`## Proyecto Integrador P4 — Final: "Territorio Solar — Plan de Transición Energética Justa"

**Escenario:** El municipio de Uribia (La Guajira), con 200.000 habitantes y el mayor potencial solar de Colombia, quiere desarrollar un plan de transición energética que sea:
- **Técnicamente viable** (física aplicada)
- **Ambientalmente sostenible** (impacto mínimo)
- **Socialmente justo** (respeto por las comunidades Wayúu)
- **Económicamente sustentable** (beneficios locales)

**Componentes del plan:**
1. **Mapa de potencial solar:** Identificar las mejores zonas para instalación
2. **Dimensionamiento:** Calcular la capacidad necesaria en MW
3. **Análisis de impacto:** Comunidades, ecosistemas, agua
4. **Modelo de gobernanza:** ¿Quién es dueño de la energía? ¿Empresa privada, Estado o comunidad?
5. **Plan de empleos verdes:** Cuántos y de qué tipo se pueden crear
6. **Hoja de ruta:** Fases de implementación en 10 años

**Formato de entrega:** Presentación tipo "pitch" de 10 minutos ante el "Concejo Municipal de Uribia" (tus compañeros), con informe técnico de soporte.

**¡Este es tu proyecto de graduación como Guardián del Sistema! 🌿⚡**`,preguntas:[`¿Cuántos MW de capacidad solar necesita Uribia para satisfacer su demanda energética?`,`¿Cómo diseñarías el modelo de gobernanza para que las comunidades Wayúu sean dueñas de la energía y no solo "beneficiarias"?`,`¿Qué propones para que los beneficios económicos del parque solar queden en el territorio y no se vayan a Bogotá o al exterior?`]},sesionB:{phetIndex:0,objetivo:`Calcular la energía total generada por un parque solar de 100 MW en La Guajira durante un año`,hiemId:`p4-s10`}}]}],u={momentos:[{id:1,nombre:`Predicción Inicial`,icono:`🔮`,descripcion:`Antes del experimento, ¿qué crees que va a pasar?`,color:`#818cf8`},{id:2,nombre:`Exploración Libre`,icono:`🔬`,descripcion:`Observa y describe lo que ves sin restricciones`,color:`#34d399`},{id:3,nombre:`Focalización`,icono:`🎯`,descripcion:`Diseña una pregunta específica y una estrategia de investigación`,color:`#fb923c`},{id:4,nombre:`Ajuste Cognitivo + CER`,icono:`📊`,descripcion:`Compara tu predicción con la evidencia y construye un argumento CER`,color:`#f472b6`}]},d=[{id:`explorador`,nombre:`Explorador/a`,descripcion:`Completaste tu primera ficha HIEM`,icono:`🔭`,color:`#818cf8`},{id:`cientifico`,nombre:`Científico/a`,descripcion:`Completaste 5 fichas HIEM`,icono:`🔬`,color:`#34d399`},{id:`ingeniero`,nombre:`Ingeniero/a`,descripcion:`Completaste el Periodo 1`,icono:`⚙️`,color:`#0ea5e9`},{id:`termodinamico`,nombre:`Termodinámico/a`,descripcion:`Completaste el Periodo 2`,icono:`🌡️`,color:`#f97316`},{id:`electromagnetico`,nombre:`Electromagnético/a`,descripcion:`Completaste el Periodo 3`,icono:`⚡`,color:`#a855f7`},{id:`guardian`,nombre:`Guardián/a del Sistema`,descripcion:`¡Completaste todos los periodos!`,icono:`🌱`,color:`#eab308`}],f=c(o(((e,t)=>{((n,r)=>{typeof e==`object`&&t!==void 0?t.exports=r():typeof define==`function`&&define.amd?define(r):(n=typeof globalThis<`u`?globalThis:n||self).Dexie=r()})(e,function(){var e=function(t,n){return(e=Object.setPrototypeOf||({__proto__:[]}instanceof Array?function(e,t){e.__proto__=t}:function(e,t){for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}))(t,n)},t=function(){return(t=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var i in t=arguments[n])Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e}).apply(this,arguments)};function n(e,t,n){if(n||arguments.length===2)for(var r,i=0,a=t.length;i<a;i++)!r&&i in t||((r||=Array.prototype.slice.call(t,0,i))[i]=t[i]);return e.concat(r||Array.prototype.slice.call(t))}var r=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:global,i=Object.keys,a=Array.isArray;function o(e,t){return typeof t==`object`&&i(t).forEach(function(n){e[n]=t[n]}),e}typeof Promise>`u`||r.Promise||(r.Promise=Promise);var s=Object.getPrototypeOf,c={}.hasOwnProperty;function l(e,t){return c.call(e,t)}function u(e,t){typeof t==`function`&&(t=t(s(e))),(typeof Reflect>`u`?i:Reflect.ownKeys)(t).forEach(function(n){f(e,n,t[n])})}var d=Object.defineProperty;function f(e,t,n,r){d(e,t,o(n&&l(n,`get`)&&typeof n.get==`function`?{get:n.get,set:n.set,configurable:!0}:{value:n,configurable:!0,writable:!0},r))}function p(e){return{from:function(t){return e.prototype=Object.create(t.prototype),f(e.prototype,`constructor`,e),{extend:u.bind(null,e.prototype)}}}}var m=Object.getOwnPropertyDescriptor,h=[].slice;function g(e,t,n){return h.call(e,t,n)}function _(e,t){return t(e)}function v(e){if(!e)throw Error(`Assertion Failed`)}function y(e){r.setImmediate?setImmediate(e):setTimeout(e,0)}function b(e,t){if(typeof t==`string`&&l(e,t))return e[t];if(!t)return e;if(typeof t!=`string`){for(var n=[],r=0,i=t.length;r<i;++r){var a=b(e,t[r]);n.push(a)}return n}var o,s=t.indexOf(`.`);return s===-1||(o=e[t.substr(0,s)])==null?void 0:b(o,t.substr(s+1))}function x(e,t,n){if(e&&t!==void 0&&!(`isFrozen`in Object&&Object.isFrozen(e)))if(typeof t!=`string`&&`length`in t){v(typeof n!=`string`&&`length`in n);for(var r=0,i=t.length;r<i;++r)x(e,t[r],n[r])}else{var o=t.indexOf(`.`);if(o!==-1){var s=t.substr(0,o),o=t.substr(o+1);if(o===``)n===void 0?a(e)&&!isNaN(parseInt(s))?e.splice(s,1):delete e[s]:e[s]=n;else{var c=e[s];if(!c||!l(e,s)){if(n===void 0)return;c=e[s]={}}x(c,o,n)}}else n===void 0?a(e)&&!isNaN(parseInt(t))?e.splice(t,1):delete e[t]:e[t]=n}}function S(e){var t,n={};for(t in e)l(e,t)&&(n[t]=e[t]);return n}var C=[].concat;function ee(e){return C.apply([],e)}var w=`BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey`.split(`,`).concat(ee([8,16,32,64].map(function(e){return[`Int`,`Uint`,`Float`].map(function(t){return t+e+`Array`})}))).filter(function(e){return r[e]}),T=new Set(w.map(function(e){return r[e]})),te=null;function ne(e){return te=new WeakMap,e=function e(t){if(!t||typeof t!=`object`)return t;var n=te.get(t);if(n)return n;if(a(t)){n=[],te.set(t,n);for(var r=0,i=t.length;r<i;++r)n.push(e(t[r]))}else if(T.has(t.constructor))n=t;else{var o,c=s(t);for(o in n=c===Object.prototype?{}:Object.create(c),te.set(t,n),t)l(t,o)&&(n[o]=e(t[o]))}return n}(e),te=null,e}var re={}.toString;function E(e){return re.call(e).slice(8,-1)}var D=typeof Symbol<`u`?Symbol.iterator:`@@iterator`,ie=typeof D==`symbol`?function(e){var t;return e!=null&&(t=e[D])&&t.apply(e)}:function(){return null};function O(e,t){t=e.indexOf(t),0<=t&&e.splice(t,1)}var k={};function A(e){var t,n,r,i;if(arguments.length===1){if(a(e))return e.slice();if(this===k&&typeof e==`string`)return[e];if(i=ie(e))for(n=[];!(r=i.next()).done;)n.push(r.value);else{if(e==null||typeof(t=e.length)!=`number`)return[e];for(n=Array(t);t--;)n[t]=e[t]}}else for(t=arguments.length,n=Array(t);t--;)n[t]=arguments[t];return n}var ae=typeof Symbol<`u`?function(e){return e[Symbol.toStringTag]===`AsyncFunction`}:function(){return!1},w=[`Unknown`,`Constraint`,`Data`,`TransactionInactive`,`ReadOnly`,`Version`,`NotFound`,`InvalidState`,`InvalidAccess`,`Abort`,`Timeout`,`QuotaExceeded`,`Syntax`,`DataClone`],j=[`Modify`,`Bulk`,`OpenFailed`,`VersionChange`,`Schema`,`Upgrade`,`InvalidTable`,`MissingAPI`,`NoSuchDatabase`,`InvalidArgument`,`SubTransaction`,`Unsupported`,`Internal`,`DatabaseClosed`,`PrematureCommit`,`ForeignAwait`].concat(w),M={VersionChanged:`Database version changed by other database connection`,DatabaseClosed:`Database has been closed`,Abort:`Transaction aborted`,TransactionInactive:`Transaction has already completed or failed`,MissingAPI:`IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb`};function oe(e,t){this.name=e,this.message=t}function se(e,t){return e+`. Errors: `+Object.keys(t).map(function(e){return t[e].toString()}).filter(function(e,t,n){return n.indexOf(e)===t}).join(`
`)}function ce(e,t,n,r){this.failures=t,this.failedKeys=r,this.successCount=n,this.message=se(e,t)}function le(e,t){this.name=`BulkError`,this.failures=Object.keys(t).map(function(e){return t[e]}),this.failuresByPos=t,this.message=se(e,this.failures)}p(oe).from(Error).extend({toString:function(){return this.name+`: `+this.message}}),p(ce).from(oe),p(le).from(oe);var ue=j.reduce(function(e,t){return e[t]=t+`Error`,e},{}),de=oe,N=j.reduce(function(e,t){var n=t+`Error`;function r(e,r){this.name=n,e?typeof e==`string`?(this.message=`${e}${r?`
 `+r:``}`,this.inner=r||null):typeof e==`object`&&(this.message=`${e.name} ${e.message}`,this.inner=e):(this.message=M[t]||n,this.inner=null)}return p(r).from(de),e[t]=r,e},{}),fe=(N.Syntax=SyntaxError,N.Type=TypeError,N.Range=RangeError,w.reduce(function(e,t){return e[t+`Error`]=N[t],e},{}));w=j.reduce(function(e,t){return[`Syntax`,`Type`,`Range`].indexOf(t)===-1&&(e[t+`Error`]=N[t]),e},{});function P(){}function pe(e){return e}function me(e,t){return e==null||e===pe?t:function(n){return t(e(n))}}function F(e,t){return function(){e.apply(this,arguments),t.apply(this,arguments)}}function he(e,t){return e===P?t:function(){var n=e.apply(this,arguments),r=(n!==void 0&&(arguments[0]=n),this.onsuccess),i=this.onerror,a=(this.onsuccess=null,this.onerror=null,t.apply(this,arguments));return r&&(this.onsuccess=this.onsuccess?F(r,this.onsuccess):r),i&&(this.onerror=this.onerror?F(i,this.onerror):i),a===void 0?n:a}}function ge(e,t){return e===P?t:function(){e.apply(this,arguments);var n=this.onsuccess,r=this.onerror;this.onsuccess=this.onerror=null,t.apply(this,arguments),n&&(this.onsuccess=this.onsuccess?F(n,this.onsuccess):n),r&&(this.onerror=this.onerror?F(r,this.onerror):r)}}function _e(e,t){return e===P?t:function(n){var r=e.apply(this,arguments),n=(o(n,r),this.onsuccess),i=this.onerror,a=(this.onsuccess=null,this.onerror=null,t.apply(this,arguments));return n&&(this.onsuccess=this.onsuccess?F(n,this.onsuccess):n),i&&(this.onerror=this.onerror?F(i,this.onerror):i),r===void 0?a===void 0?void 0:a:o(r,a)}}function ve(e,t){return e===P?t:function(){return!1!==t.apply(this,arguments)&&e.apply(this,arguments)}}function ye(e,t){return e===P?t:function(){var n=e.apply(this,arguments);if(n&&typeof n.then==`function`){for(var r=this,i=arguments.length,a=Array(i);i--;)a[i]=arguments[i];return n.then(function(){return t.apply(r,a)})}return t.apply(this,arguments)}}w.ModifyError=ce,w.DexieError=oe,w.BulkError=le;var I=typeof location<`u`&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function be(e){I=e}var xe={},Se=100,Ce=typeof Promise>`u`?[]:(j=Promise.resolve(),typeof crypto<`u`&&crypto.subtle?[Ce=crypto.subtle.digest(`SHA-512`,new Uint8Array([0])),s(Ce),j]:[j,s(j),j]),j=Ce[0],we=Ce[1],we=we&&we.then,Te=j&&j.constructor,Ee=!!Ce[2],De=function(e,t){Ne.push([e,t]),ke&&=(queueMicrotask(He),!1)},Oe=!0,ke=!0,Ae=[],je=[],Me=pe,L={id:`global`,global:!0,ref:0,unhandleds:[],onunhandled:P,pgp:!1,env:{},finalize:P},R=L,Ne=[],Pe=0,Fe=[];function z(e){if(typeof this!=`object`)throw TypeError(`Promises must be constructed via new`);this._listeners=[],this._lib=!1;var t=this._PSD=R;if(typeof e!=`function`){if(e!==xe)throw TypeError(`Not a function`);this._state=arguments[1],this._value=arguments[2],!1===this._state&&Re(this,this._value)}else this._state=null,this._value=null,++t.ref,function e(t,n){try{n(function(n){if(t._state===null){if(n===t)throw TypeError(`A promise cannot be resolved with itself.`);var r=t._lib&&Ue();n&&typeof n.then==`function`?e(t,function(e,t){n instanceof z?n._then(e,t):n.then(e,t)}):(t._state=!0,t._value=n,ze(t)),r&&We()}},Re.bind(null,t))}catch(e){Re(t,e)}}(this,e)}var Ie={get:function(){var e=R,t=Xe;function n(n,r){var i=this,a=!e.global&&(e!==R||t!==Xe),o=a&&!et(),s=new z(function(t,s){Be(i,new Le(ot(n,e,a,o),ot(r,e,a,o),t,s,e))});return this._consoleTask&&(s._consoleTask=this._consoleTask),s}return n.prototype=xe,n},set:function(e){f(this,`then`,e&&e.prototype===xe?Ie:{get:function(){return e},set:Ie.set})}};function Le(e,t,n,r,i){this.onFulfilled=typeof e==`function`?e:null,this.onRejected=typeof t==`function`?t:null,this.resolve=n,this.reject=r,this.psd=i}function Re(e,t){var n,r;je.push(t),e._state===null&&(n=e._lib&&Ue(),t=Me(t),e._state=!1,e._value=t,r=e,Ae.some(function(e){return e._value===r._value})||Ae.push(r),ze(e),n)&&We()}function ze(e){var t=e._listeners;e._listeners=[];for(var n=0,r=t.length;n<r;++n)Be(e,t[n]);var i=e._PSD;--i.ref||i.finalize(),Pe===0&&(++Pe,De(function(){--Pe==0&&Ge()},[]))}function Be(e,t){if(e._state===null)e._listeners.push(t);else{var n=e._state?t.onFulfilled:t.onRejected;if(n===null)return(e._state?t.resolve:t.reject)(e._value);++t.psd.ref,++Pe,De(Ve,[n,e,t])}}function Ve(e,t,n){try{var r,i=t._value;!t._state&&je.length&&(je=[]),r=I&&t._consoleTask?t._consoleTask.run(function(){return e(i)}):e(i),t._state||je.indexOf(i)!==-1||(e=>{for(var t=Ae.length;t;)if(Ae[--t]._value===e._value)return Ae.splice(t,1)})(t),n.resolve(r)}catch(e){n.reject(e)}finally{--Pe==0&&Ge(),--n.psd.ref||n.psd.finalize()}}function He(){at(L,function(){Ue()&&We()})}function Ue(){var e=Oe;return ke=Oe=!1,e}function We(){var e,t,n;do for(;0<Ne.length;)for(e=Ne,Ne=[],n=e.length,t=0;t<n;++t){var r=e[t];r[0].apply(null,r[1])}while(0<Ne.length);ke=Oe=!0}function Ge(){for(var e=Ae,t=(Ae=[],e.forEach(function(e){e._PSD.onunhandled.call(null,e._value,e)}),Fe.slice(0)),n=t.length;n;)t[--n]()}function Ke(e){return new z(xe,!1,e)}function B(e,t){var n=R;return function(){var r=Ue(),i=R;try{return rt(n,!0),e.apply(this,arguments)}catch(e){t&&t(e)}finally{rt(i,!1),r&&We()}}}u(z.prototype,{then:Ie,_then:function(e,t){Be(this,new Le(null,null,e,t,R))},catch:function(e){var t,n;return arguments.length===1?this.then(null,e):(t=e,n=arguments[1],typeof t==`function`?this.then(null,function(e){return(e instanceof t?n:Ke)(e)}):this.then(null,function(e){return(e&&e.name===t?n:Ke)(e)}))},finally:function(e){return this.then(function(t){return z.resolve(e()).then(function(){return t})},function(t){return z.resolve(e()).then(function(){return Ke(t)})})},timeout:function(e,t){var n=this;return e<1/0?new z(function(r,i){var a=setTimeout(function(){return i(new N.Timeout(t))},e);n.then(r,i).finally(clearTimeout.bind(null,a))}):this}}),typeof Symbol<`u`&&Symbol.toStringTag&&f(z.prototype,Symbol.toStringTag,`Dexie.Promise`),L.env=it(),u(z,{all:function(){var e=A.apply(null,arguments).map(tt);return new z(function(t,n){e.length===0&&t([]);var r=e.length;e.forEach(function(i,a){return z.resolve(i).then(function(n){e[a]=n,--r||t(e)},n)})})},resolve:function(e){return e instanceof z?e:e&&typeof e.then==`function`?new z(function(t,n){e.then(t,n)}):new z(xe,!0,e)},reject:Ke,race:function(){var e=A.apply(null,arguments).map(tt);return new z(function(t,n){e.map(function(e){return z.resolve(e).then(t,n)})})},PSD:{get:function(){return R},set:function(e){return R=e}},totalEchoes:{get:function(){return Xe}},newPSD:Qe,usePSD:at,scheduler:{get:function(){return De},set:function(e){De=e}},rejectionMapper:{get:function(){return Me},set:function(e){Me=e}},follow:function(e,t){return new z(function(n,r){return Qe(function(t,n){var r=R;r.unhandleds=[],r.onunhandled=n,r.finalize=F(function(){var e,r=this;e=function(){r.unhandleds.length===0?t():n(r.unhandleds[0])},Fe.push(function t(){e(),Fe.splice(Fe.indexOf(t),1)}),++Pe,De(function(){--Pe==0&&Ge()},[])},r.finalize),e()},t,n,r)})}}),Te&&(Te.allSettled&&f(z,`allSettled`,function(){var e=A.apply(null,arguments).map(tt);return new z(function(t){e.length===0&&t([]);var n=e.length,r=Array(n);e.forEach(function(e,i){return z.resolve(e).then(function(e){return r[i]={status:`fulfilled`,value:e}},function(e){return r[i]={status:`rejected`,reason:e}}).then(function(){return--n||t(r)})})})}),Te.any&&typeof AggregateError<`u`&&f(z,`any`,function(){var e=A.apply(null,arguments).map(tt);return new z(function(t,n){e.length===0&&n(AggregateError([]));var r=e.length,i=Array(r);e.forEach(function(e,a){return z.resolve(e).then(function(e){return t(e)},function(e){i[a]=e,--r||n(AggregateError(i))})})})}),Te.withResolvers)&&(z.withResolvers=Te.withResolvers);var V={awaits:0,echoes:0,id:0},qe=0,Je=[],Ye=0,Xe=0,Ze=0;function Qe(e,t,n,r){var i=R,a=Object.create(i),t=(a.parent=i,a.ref=0,a.global=!1,a.id=++Ze,L.env,a.env=Ee?{Promise:z,PromiseProp:{value:z,configurable:!0,writable:!0},all:z.all,race:z.race,allSettled:z.allSettled,any:z.any,resolve:z.resolve,reject:z.reject}:{},t&&o(a,t),++i.ref,a.finalize=function(){--this.parent.ref||this.parent.finalize()},at(a,e,n,r));return a.ref===0&&a.finalize(),t}function $e(){return V.id||=++qe,++V.awaits,V.echoes+=Se,V.id}function et(){return!!V.awaits&&(--V.awaits==0&&(V.id=0),V.echoes=V.awaits*Se,!0)}function tt(e){return V.echoes&&e&&e.constructor===Te?($e(),e.then(function(e){return et(),e},function(e){return et(),H(e)})):e}function nt(){var e=Je[Je.length-1];Je.pop(),rt(e,!1)}function rt(e,t){var n,i,a=R;(t?!V.echoes||Ye++&&e===R:!Ye||--Ye&&e===R)||queueMicrotask(t?function(e){++Xe,V.echoes&&--V.echoes!=0||(V.echoes=V.awaits=V.id=0),Je.push(R),rt(e,!0)}.bind(null,e):nt),e!==R&&(R=e,a===L&&(L.env=it()),Ee)&&(n=L.env.Promise,i=e.env,a.global||e.global)&&(Object.defineProperty(r,"Promise",i.PromiseProp),n.all=i.all,n.race=i.race,n.resolve=i.resolve,n.reject=i.reject,i.allSettled&&(n.allSettled=i.allSettled),i.any)&&(n.any=i.any)}function it(){var e=r.Promise;return Ee?{Promise:e,PromiseProp:Object.getOwnPropertyDescriptor(r,`Promise`),all:e.all,race:e.race,allSettled:e.allSettled,any:e.any,resolve:e.resolve,reject:e.reject}:{}}function at(e,t,n,r,i){var a=R;try{return rt(e,!0),t(n,r,i)}finally{rt(a,!1)}}function ot(e,t,n,r){return typeof e==`function`?function(){var i=R;n&&$e(),rt(t,!0);try{return e.apply(this,arguments)}finally{rt(i,!1),r&&queueMicrotask(et)}}:e}function st(e){Promise===Te&&V.echoes===0?Ye===0?e():enqueueNativeMicroTask(e):setTimeout(e,0)}(``+we).indexOf(`[native code]`)===-1&&($e=et=P);var H=z.reject,ct=`￿`,U=`Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.`,lt=`String expected.`,ut=`__dbnames`,dt=`readonly`,ft=`readwrite`;function pt(e,t){return e?t?function(){return e.apply(this,arguments)&&t.apply(this,arguments)}:e:t}var mt={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function ht(e){return typeof e!=`string`||/\./.test(e)?function(e){return e}:function(t){return t[e]===void 0&&e in t&&delete(t=ne(t))[e],t}}function gt(){throw N.Type(`Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.`)}function W(e,t){try{var n=_t(e),r=_t(t);if(n!==r)return n===`Array`?1:r===`Array`?-1:n===`binary`?1:r===`binary`?-1:n===`string`?1:r===`string`?-1:n===`Date`?1:r===`Date`?-1:NaN;switch(n){case`number`:case`Date`:case`string`:return t<e?1:e<t?-1:0;case`binary`:for(var i=vt(e),a=vt(t),o=i.length,s=a.length,c=o<s?o:s,l=0;l<c;++l)if(i[l]!==a[l])return i[l]<a[l]?-1:1;return o===s?0:o<s?-1:1;case`Array`:for(var u=e,d=t,f=u.length,p=d.length,m=f<p?f:p,h=0;h<m;++h){var g=W(u[h],d[h]);if(g!==0)return g}return f===p?0:f<p?-1:1}}catch{}return NaN}function _t(e){var t=typeof e;return t==`object`&&(ArrayBuffer.isView(e)||(t=E(e))===`ArrayBuffer`)?`binary`:t}function vt(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function yt(e,t,n){var r=e.schema.yProps;return r?(t&&0<n.numFailures&&(t=t.filter(function(e,t){return!n.failures[t]})),Promise.all(r.map(function(n){return n=n.updatesTable,t?e.db.table(n).where(`k`).anyOf(t).delete():e.db.table(n).clear()})).then(function(){return n})):n}xt.prototype.execute=function(e){var t=this[`@@propmod`];if(t.add!==void 0){var r=t.add;if(a(r))return n(n([],a(e)?e:[],!0),r,!0).sort();if(typeof r==`number`)return(Number(e)||0)+r;if(typeof r==`bigint`)try{return BigInt(e)+r}catch{return BigInt(0)+r}throw TypeError(`Invalid term ${r}`)}if(t.remove!==void 0){var i=t.remove;if(a(i))return a(e)?e.filter(function(e){return!i.includes(e)}).sort():[];if(typeof i==`number`)return Number(e)-i;if(typeof i==`bigint`)try{return BigInt(e)-i}catch{return BigInt(0)-i}throw TypeError(`Invalid subtrahend ${i}`)}return r=(r=t.replacePrefix)?.[0],r&&typeof e==`string`&&e.startsWith(r)?t.replacePrefix[1]+e.substring(r.length):e};var bt=xt;function xt(e){this[`@@propmod`]=e}function St(e,t){for(var n=i(t),r=n.length,a=!1,o=0;o<r;++o){var s=n[o],c=t[s],l=b(e,s);c instanceof bt?(x(e,s,c.execute(l)),a=!0):l!==c&&(x(e,s,c),a=!0)}return a}G.prototype._trans=function(e,t,n){var r=this._tx||R.trans,i=this.name,a=I&&typeof console<`u`&&console.createTask&&console.createTask(`Dexie: ${e===`readonly`?`read`:`write`} ${this.name}`);function o(e,n,r){if(r.schema[i])return t(r.idbtrans,r);throw new N.NotFound(`Table `+i+` not part of transaction`)}var s=Ue();try{var c=r&&r.db._novip===this.db._novip?r===R.trans?r._promise(e,o,n):Qe(function(){return r._promise(e,o,n)},{trans:r,transless:R.transless||R}):function e(t,n,r,i){if(t.idbdb&&(t._state.openComplete||R.letThrough||t._vip)){var a=t._createTransaction(n,r,t._dbSchema);try{a.create(),t._state.PR1398_maxLoop=3}catch(a){return a.name===ue.InvalidState&&t.isOpen()&&0<--t._state.PR1398_maxLoop?(console.warn(`Dexie: Need to reopen db`),t.close({disableAutoOpen:!1}),t.open().then(function(){return e(t,n,r,i)})):H(a)}return a._promise(n,function(e,t){return Qe(function(){return R.trans=a,i(e,t,a)})}).then(function(e){if(n===`readwrite`)try{a.idbtrans.commit()}catch{}return n===`readonly`?e:a._completion.then(function(){return e})})}if(t._state.openComplete)return H(new N.DatabaseClosed(t._state.dbOpenError));if(!t._state.isBeingOpened){if(!t._state.autoOpen)return H(new N.DatabaseClosed);t.open().catch(P)}return t._state.dbReadyPromise.then(function(){return e(t,n,r,i)})}(this.db,e,[this.name],o);return a&&(c._consoleTask=a,c=c.catch(function(e){return console.trace(e),H(e)})),c}finally{s&&We()}},G.prototype.get=function(e,t){var n=this;return e&&e.constructor===Object?this.where(e).first(t):e==null?H(new N.Type(`Invalid argument to Table.get()`)):this._trans(`readonly`,function(t){return n.core.get({trans:t,key:e}).then(function(e){return n.hook.reading.fire(e)})}).then(t)},G.prototype.where=function(e){if(typeof e==`string`)return new this.db.WhereClause(this,e);if(a(e))return new this.db.WhereClause(this,`[${e.join(`+`)}]`);var t=i(e);if(t.length===1)return this.where(t[0]).equals(e[t[0]]);var n=this.schema.indexes.concat(this.schema.primKey).filter(function(e){if(e.compound&&t.every(function(t){return 0<=e.keyPath.indexOf(t)})){for(var n=0;n<t.length;++n)if(t.indexOf(e.keyPath[n])===-1)return!1;return!0}return!1}).sort(function(e,t){return e.keyPath.length-t.keyPath.length})[0];if(n&&this.db._maxKey!==ct)return s=n.keyPath.slice(0,t.length),this.where(s).equals(s.map(function(t){return e[t]}));!n&&I&&console.warn(`The query ${JSON.stringify(e)} on ${this.name} would benefit from a compound index [${t.join(`+`)}]`);var r=this.schema.idxByName;function o(e,t){return W(e,t)===0}var s=t.reduce(function(t,n){var i=t[0],t=t[1],s=r[n],c=e[n];return[i||s,i||!s?pt(t,s&&s.multi?function(e){return e=b(e,n),a(e)&&e.some(function(e){return o(c,e)})}:function(e){return o(c,b(e,n))}):t]},[null,null]),c=s[0],s=s[1];return c?this.where(c.name).equals(e[c.keyPath]).filter(s):n?this.filter(s):this.where(t).equals(``)},G.prototype.filter=function(e){return this.toCollection().and(e)},G.prototype.count=function(e){return this.toCollection().count(e)},G.prototype.offset=function(e){return this.toCollection().offset(e)},G.prototype.limit=function(e){return this.toCollection().limit(e)},G.prototype.each=function(e){return this.toCollection().each(e)},G.prototype.toArray=function(e){return this.toCollection().toArray(e)},G.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},G.prototype.orderBy=function(e){return new this.db.Collection(new this.db.WhereClause(this,a(e)?`[${e.join(`+`)}]`:e))},G.prototype.reverse=function(){return this.toCollection().reverse()},G.prototype.mapToClass=function(t){for(var n=this.db,r=this.name,i=((this.schema.mappedClass=t).prototype instanceof gt&&(t=(t=>{var i=s,a=t;if(typeof a!=`function`&&a!==null)throw TypeError(`Class extends value `+String(a)+` is not a constructor or null`);function o(){this.constructor=i}function s(){return t!==null&&t.apply(this,arguments)||this}return e(i,a),i.prototype=a===null?Object.create(a):(o.prototype=a.prototype,new o),Object.defineProperty(s.prototype,"db",{get:function(){return n},enumerable:!1,configurable:!0}),s.prototype.table=function(){return r},s})(t)),new Set),a=t.prototype;a;a=s(a))Object.getOwnPropertyNames(a).forEach(function(e){return i.add(e)});function o(e){if(!e)return e;var n,r=Object.create(t.prototype);for(n in e)if(!i.has(n))try{r[n]=e[n]}catch{}return r}return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=o,this.hook(`reading`,o),t},G.prototype.defineClass=function(){return this.mapToClass(function(e){o(this,e)})},G.prototype.add=function(e,t){var n=this,r=this.schema.primKey,i=r.auto,a=r.keyPath,o=e;return a&&i&&(o=ht(a)(e)),this._trans(`readwrite`,function(e){return n.core.mutate({trans:e,type:`add`,keys:t==null?null:[t],values:[o]})}).then(function(e){return e.numFailures?z.reject(e.failures[0]):e.lastResult}).then(function(t){if(a)try{x(e,a,t)}catch{}return t})},G.prototype.upsert=function(e,t){var n=this,r=this.schema.primKey.keyPath;return this._trans(`readwrite`,function(i){return n.core.get({trans:i,key:e}).then(function(a){var o=a??{};return St(o,t),r&&x(o,r,e),n.core.mutate({trans:i,type:`put`,values:[o],keys:[e],upsert:!0,updates:{keys:[e],changeSpecs:[t]}}).then(function(e){return e.numFailures?z.reject(e.failures[0]):!!a})})})},G.prototype.update=function(e,t){return typeof e!=`object`||a(e)?this.where(`:id`).equals(e).modify(t):(e=b(e,this.schema.primKey.keyPath))===void 0?H(new N.InvalidArgument(`Given object does not contain its primary key`)):this.where(`:id`).equals(e).modify(t)},G.prototype.put=function(e,t){var n=this,r=this.schema.primKey,i=r.auto,a=r.keyPath,o=e;return a&&i&&(o=ht(a)(e)),this._trans(`readwrite`,function(e){return n.core.mutate({trans:e,type:`put`,values:[o],keys:t==null?null:[t]})}).then(function(e){return e.numFailures?z.reject(e.failures[0]):e.lastResult}).then(function(t){if(a)try{x(e,a,t)}catch{}return t})},G.prototype.delete=function(e){var t=this;return this._trans(`readwrite`,function(n){return t.core.mutate({trans:n,type:`delete`,keys:[e]}).then(function(n){return yt(t,[e],n)}).then(function(e){return e.numFailures?z.reject(e.failures[0]):void 0})})},G.prototype.clear=function(){var e=this;return this._trans(`readwrite`,function(t){return e.core.mutate({trans:t,type:`deleteRange`,range:mt}).then(function(t){return yt(e,null,t)})}).then(function(e){return e.numFailures?z.reject(e.failures[0]):void 0})},G.prototype.bulkGet=function(e){var t=this;return this._trans(`readonly`,function(n){return t.core.getMany({keys:e,trans:n}).then(function(e){return e.map(function(e){return t.hook.reading.fire(e)})})})},G.prototype.bulkAdd=function(e,t,n){var r=this,i=Array.isArray(t)?t:void 0,a=(n||=i?void 0:t)?n.allKeys:void 0;return this._trans(`readwrite`,function(t){var n=r.schema.primKey,o=n.auto,n=n.keyPath;if(n&&i)throw new N.InvalidArgument(`bulkAdd(): keys argument invalid on tables with inbound keys`);if(i&&i.length!==e.length)throw new N.InvalidArgument(`Arguments objects and keys must have the same length`);var s=e.length,o=n&&o?e.map(ht(n)):e;return r.core.mutate({trans:t,type:`add`,keys:i,values:o,wantResults:a}).then(function(e){var t=e.numFailures,n=e.failures;if(t===0)return a?e.results:e.lastResult;throw new le(`${r.name}.bulkAdd(): ${t} of ${s} operations failed`,n)})})},G.prototype.bulkPut=function(e,t,n){var r=this,i=Array.isArray(t)?t:void 0,a=(n||=i?void 0:t)?n.allKeys:void 0;return this._trans(`readwrite`,function(t){var n=r.schema.primKey,o=n.auto,n=n.keyPath;if(n&&i)throw new N.InvalidArgument(`bulkPut(): keys argument invalid on tables with inbound keys`);if(i&&i.length!==e.length)throw new N.InvalidArgument(`Arguments objects and keys must have the same length`);var s=e.length,o=n&&o?e.map(ht(n)):e;return r.core.mutate({trans:t,type:`put`,keys:i,values:o,wantResults:a}).then(function(e){var t=e.numFailures,n=e.failures;if(t===0)return a?e.results:e.lastResult;throw new le(`${r.name}.bulkPut(): ${t} of ${s} operations failed`,n)})})},G.prototype.bulkUpdate=function(e){var t=this,n=this.core,r=e.map(function(e){return e.key}),i=e.map(function(e){return e.changes}),a=[];return this._trans(`readwrite`,function(o){return n.getMany({trans:o,keys:r,cache:`clone`}).then(function(s){var c=[],l=[],u=(e.forEach(function(e,n){var r=e.key,i=e.changes,o=s[n];if(o){for(var u=0,d=Object.keys(i);u<d.length;u++){var f=d[u],p=i[f];if(f===t.schema.primKey.keyPath){if(W(p,r)!==0)throw new N.Constraint(`Cannot update primary key in bulkUpdate()`)}else x(o,f,p)}a.push(n),c.push(r),l.push(o)}}),c.length);return n.mutate({trans:o,type:`put`,keys:c,values:l,updates:{keys:r,changeSpecs:i}}).then(function(e){var n=e.numFailures,r=e.failures;if(n===0)return u;for(var i=0,o=Object.keys(r);i<o.length;i++){var s,c=o[i],l=a[Number(c)];l!=null&&(s=r[c],delete r[c],r[l]=s)}throw new le(`${t.name}.bulkUpdate(): ${n} of ${u} operations failed`,r)})})})},G.prototype.bulkDelete=function(e){var t=this,n=e.length;return this._trans(`readwrite`,function(n){return t.core.mutate({trans:n,type:`delete`,keys:e}).then(function(n){return yt(t,e,n)})}).then(function(e){var r=e.numFailures,i=e.failures;if(r===0)return e.lastResult;throw new le(`${t.name}.bulkDelete(): ${r} of ${n} operations failed`,i)})};var Ct=G;function G(){}function wt(e){function t(t,r){if(r){for(var i=arguments.length,a=Array(i-1);--i;)a[i-1]=arguments[i];return n[t].subscribe.apply(null,a),e}if(typeof t==`string`)return n[t]}var n={};t.addEventType=s;for(var r=1,o=arguments.length;r<o;++r)s(arguments[r]);return t;function s(e,r,o){var c,l;if(typeof e!=`object`)return r||=ve,l={subscribers:[],fire:o||=P,subscribe:function(e){l.subscribers.indexOf(e)===-1&&(l.subscribers.push(e),l.fire=r(l.fire,e))},unsubscribe:function(e){l.subscribers=l.subscribers.filter(function(t){return t!==e}),l.fire=l.subscribers.reduce(r,o)}},n[e]=t[e]=l;i(c=e).forEach(function(e){var t=c[e];if(a(t))s(e,c[e][0],c[e][1]);else{if(t!==`asap`)throw new N.InvalidArgument(`Invalid event config`);var n=s(e,pe,function(){for(var e=arguments.length,t=Array(e);e--;)t[e]=arguments[e];n.subscribers.forEach(function(e){y(function(){e.apply(null,t)})})})}})}}function Tt(e,t){return p(t).from({prototype:e}),t}function Et(e,t){return!(e.filter||e.algorithm||e.or)&&(t?e.justLimit:!e.replayFilter)}function Dt(e,t){e.filter=pt(e.filter,t)}function Ot(e,t,n){var r=e.replayFilter;e.replayFilter=r?function(){return pt(r(),t())}:t,e.justLimit=n&&!r}function kt(e,t){if(e.isPrimKey)return t.primaryKey;var n=t.getIndexByKeyPath(e.index);if(n)return n;throw new N.Schema(`KeyPath `+e.index+` on object store `+t.name+` is not indexed`)}function At(e,t,n){var r=kt(e,t.schema);return t.openCursor({trans:n,values:!e.keysOnly,reverse:e.dir===`prev`,unique:!!e.unique,query:{index:r,range:e.range}})}function jt(e,t,n,r){var i,a,o=e.replayFilter?pt(e.filter,e.replayFilter()):e.filter;return e.or?(i={},a=function(e,n,r){var a,s;o&&!o(n,r,function(e){return n.stop(e)},function(e){return n.fail(e)})||((s=``+(a=n.primaryKey))==`[object ArrayBuffer]`&&(s=``+new Uint8Array(a)),l(i,s))||(i[s]=!0,t(e,n,r))},Promise.all([e.or._iterate(a,n),Mt(At(e,r,n),e.algorithm,a,!e.keysOnly&&e.valueMapper)])):Mt(At(e,r,n),pt(e.algorithm,o),t,!e.keysOnly&&e.valueMapper)}function Mt(e,t,n,r){var i=B(r?function(e,t,i){return n(r(e),t,i)}:n);return e.then(function(e){if(e)return e.start(function(){var n=function(){return e.continue()};t&&!t(e,function(e){return n=e},function(t){e.stop(t),n=P},function(t){e.fail(t),n=P})||i(e.value,e,function(e){return n=e}),n()})})}K.prototype._read=function(e,t){var n=this._ctx;return n.error?n.table._trans(null,H.bind(null,n.error)):n.table._trans(`readonly`,e).then(t)},K.prototype._write=function(e){var t=this._ctx;return t.error?t.table._trans(null,H.bind(null,t.error)):t.table._trans(`readwrite`,e,`locked`)},K.prototype._addAlgorithm=function(e){var t=this._ctx;t.algorithm=pt(t.algorithm,e)},K.prototype._iterate=function(e,t){return jt(this._ctx,e,t,this._ctx.table.core)},K.prototype.clone=function(e){var t=Object.create(this.constructor.prototype),n=Object.create(this._ctx);return e&&o(n,e),t._ctx=n,t},K.prototype.raw=function(){return this._ctx.valueMapper=null,this},K.prototype.each=function(e){var t=this._ctx;return this._read(function(n){return jt(t,e,n,t.table.core)})},K.prototype.count=function(e){var t=this;return this._read(function(e){var n,r=t._ctx,i=r.table.core;return Et(r,!0)?i.count({trans:e,query:{index:kt(r,i.schema),range:r.range}}).then(function(e){return Math.min(e,r.limit)}):(n=0,jt(r,function(){return++n,!1},e,i).then(function(){return n}))}).then(e)},K.prototype.sortBy=function(e,t){var n=e.split(`.`).reverse(),r=n[0],i=n.length-1;function a(e,t){return t?a(e[n[t]],t-1):e[r]}var o=this._ctx.dir===`next`?1:-1;function s(e,t){return W(a(e,i),a(t,i))*o}return this.toArray(function(e){return e.slice().sort(s)}).then(t)},K.prototype.toArray=function(e){var t=this;return this._read(function(e){var n,r,i,a=t._ctx;return Et(a,!0)&&0<a.limit?(n=a.valueMapper,r=kt(a,a.table.core.schema),a.table.core.query({trans:e,limit:a.limit,values:!0,direction:a.dir===`prev`?`prev`:void 0,query:{index:r,range:a.range}}).then(function(e){return e=e.result,n?e.map(n):e})):(i=[],jt(a,function(e){return i.push(e)},e,a.table.core).then(function(){return i}))},e)},K.prototype.offset=function(e){var t=this._ctx;return e<=0||(t.offset+=e,Et(t)?Ot(t,function(){var t=e;return function(e,n){return t===0||(t===1?--t:n(function(){e.advance(t),t=0}),!1)}}):Ot(t,function(){var t=e;return function(){return--t<0}})),this},K.prototype.limit=function(e){return this._ctx.limit=Math.min(this._ctx.limit,e),Ot(this._ctx,function(){var t=e;return function(e,n,r){return--t<=0&&n(r),0<=t}},!0),this},K.prototype.until=function(e,t){return Dt(this._ctx,function(n,r,i){return!e(n.value)||(r(i),t)}),this},K.prototype.first=function(e){return this.limit(1).toArray(function(e){return e[0]}).then(e)},K.prototype.last=function(e){return this.reverse().first(e)},K.prototype.filter=function(e){var t;return Dt(this._ctx,function(t){return e(t.value)}),(t=this._ctx).isMatch=pt(t.isMatch,e),this},K.prototype.and=function(e){return this.filter(e)},K.prototype.or=function(e){return new this.db.WhereClause(this._ctx.table,e,this)},K.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir===`prev`?`next`:`prev`,this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},K.prototype.desc=function(){return this.reverse()},K.prototype.eachKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(t,n){e(n.key,n)})},K.prototype.eachUniqueKey=function(e){return this._ctx.unique=`unique`,this.eachKey(e)},K.prototype.eachPrimaryKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(t,n){e(n.primaryKey,n)})},K.prototype.keys=function(e){var t=this._ctx,n=(t.keysOnly=!t.isMatch,[]);return this.each(function(e,t){n.push(t.key)}).then(function(){return n}).then(e)},K.prototype.primaryKeys=function(e){var t=this._ctx;if(Et(t,!0)&&0<t.limit)return this._read(function(e){var n=kt(t,t.table.core.schema);return t.table.core.query({trans:e,values:!1,limit:t.limit,direction:t.dir===`prev`?`prev`:void 0,query:{index:n,range:t.range}})}).then(function(e){return e.result}).then(e);t.keysOnly=!t.isMatch;var n=[];return this.each(function(e,t){n.push(t.primaryKey)}).then(function(){return n}).then(e)},K.prototype.uniqueKeys=function(e){return this._ctx.unique=`unique`,this.keys(e)},K.prototype.firstKey=function(e){return this.limit(1).keys(function(e){return e[0]}).then(e)},K.prototype.lastKey=function(e){return this.reverse().firstKey(e)},K.prototype.distinct=function(){var e,t=this._ctx,t=t.index&&t.table.schema.idxByName[t.index];return t&&t.multi&&(e={},Dt(this._ctx,function(t){var t=t.primaryKey.toString(),n=l(e,t);return e[t]=!0,!n})),this},K.prototype.modify=function(e){var t=this,n=this._ctx;return this._write(function(r){function a(e,t){var n=t.failures;p+=e-t.numFailures;for(var r=0,a=i(n);r<a.length;r++){var o=a[r];f.push(n[o])}}var o=typeof e==`function`?e:function(t){return St(t,e)},s=n.table.core,c=s.schema.primaryKey,l=c.outbound,u=c.extractKey,d=200,c=t.db._options.modifyChunkSize,f=(c&&(d=typeof c==`object`?c[s.name]||c[`*`]||200:c),[]),p=0,m=[],h=e===Pt;return t.clone().primaryKeys().then(function(t){function i(f){var p=Math.min(d,t.length-f),m=t.slice(f,f+p);return(h?Promise.resolve([]):s.getMany({trans:r,keys:m,cache:`immutable`})).then(function(g){var _=[],v=[],y=l?[]:null,b=h?m:[];if(!h)for(var x=0;x<p;++x){var S=g[x],C={value:ne(S),primKey:t[f+x]};!1!==o.call(C,C.value,C)&&(C.value==null?b.push(t[f+x]):l||W(u(S),u(C.value))===0?(v.push(C.value),l&&y.push(t[f+x])):(b.push(t[f+x]),_.push(C.value)))}return Promise.resolve(0<_.length&&s.mutate({trans:r,type:`add`,values:_}).then(function(e){for(var t in e.failures)b.splice(parseInt(t),1);a(_.length,e)})).then(function(){return(0<v.length||c&&typeof e==`object`)&&s.mutate({trans:r,type:`put`,keys:y,values:v,criteria:c,changeSpec:typeof e!=`function`&&e,isAdditionalChunk:0<f}).then(function(e){return a(v.length,e)})}).then(function(){return(0<b.length||c&&h)&&s.mutate({trans:r,type:`delete`,keys:b,criteria:c,isAdditionalChunk:0<f}).then(function(e){return yt(n.table,b,e)}).then(function(e){return a(b.length,e)})}).then(function(){return t.length>f+p&&i(f+d)})})}var c=Et(n)&&n.limit===1/0&&(typeof e!=`function`||h)&&{index:n.index,range:n.range};return i(0).then(function(){if(0<f.length)throw new ce(`Error modifying one or more objects`,f,p,m);return t.length})})})},K.prototype.delete=function(){var e=this._ctx,t=e.range;return!Et(e)||e.table.schema.yProps||!e.isPrimKey&&t.type!==3?this.modify(Pt):this._write(function(n){var r=e.table.core.schema.primaryKey,i=t;return e.table.core.count({trans:n,query:{index:r,range:i}}).then(function(t){return e.table.core.mutate({trans:n,type:`deleteRange`,range:i}).then(function(e){var n=e.failures,e=e.numFailures;if(e)throw new ce(`Could not delete some values`,Object.keys(n).map(function(e){return n[e]}),t-e);return t-e})})})};var Nt=K;function K(){}var Pt=function(e,t){return t.value=null};function Ft(e,t){return e<t?-1:e===t?0:1}function It(e,t){return t<e?-1:e===t?0:1}function q(e,t,n){return e=e instanceof Vt?new e.Collection(e):e,e._ctx.error=new(n||TypeError)(t),e}function Lt(e){return new e.Collection(e,function(){return Bt(``)}).limit(0)}function Rt(e,t,n,r){var i,a,o,s,c,l,u,d=n.length;if(!n.every(function(e){return typeof e==`string`}))return q(e,lt);function f(e){i=e===`next`?function(e){return e.toUpperCase()}:function(e){return e.toLowerCase()},a=e===`next`?function(e){return e.toLowerCase()}:function(e){return e.toUpperCase()},o=e===`next`?Ft:It;var t=n.map(function(e){return{lower:a(e),upper:i(e)}}).sort(function(e,t){return o(e.lower,t.lower)});s=t.map(function(e){return e.upper}),c=t.map(function(e){return e.lower}),u=(l=e)===`next`?``:r}f(`next`);var e=new e.Collection(e,function(){return zt(s[0],c[d-1]+r)}),p=(e._ondirectionchange=function(e){f(e)},0);return e._addAlgorithm(function(e,n,r){var i=e.key;if(typeof i==`string`){var f=a(i);if(t(f,c,p))return!0;for(var m=null,h=p;h<d;++h){var g=((e,t,n,r,i,a)=>{for(var o=Math.min(e.length,r.length),s=-1,c=0;c<o;++c){var l=t[c];if(l!==r[c])return i(e[c],n[c])<0?e.substr(0,c)+n[c]+n.substr(c+1):i(e[c],r[c])<0?e.substr(0,c)+r[c]+n.substr(c+1):0<=s?e.substr(0,s)+t[s]+n.substr(s+1):null;i(e[c],l)<0&&(s=c)}return o<r.length&&a===`next`?e+n.substr(e.length):o<e.length&&a===`prev`?e.substr(0,n.length):s<0?null:e.substr(0,s)+r[s]+n.substr(s+1)})(i,f,s[h],c[h],o,l);g===null&&m===null?p=h+1:(m===null||0<o(m,g))&&(m=g)}n(m===null?r:function(){e.continue(m+u)})}return!1}),e}function zt(e,t,n,r){return{type:2,lower:e,upper:t,lowerOpen:n,upperOpen:r}}function Bt(e){return{type:1,lower:e,upper:e}}Object.defineProperty(J.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),J.prototype.between=function(e,t,n,r){n=!1!==n,r=!0===r;try{return 0<this._cmp(e,t)||this._cmp(e,t)===0&&(n||r)&&(!n||!r)?Lt(this):new this.Collection(this,function(){return zt(e,t,!n,!r)})}catch{return q(this,U)}},J.prototype.equals=function(e){return e==null?q(this,U):new this.Collection(this,function(){return Bt(e)})},J.prototype.above=function(e){return e==null?q(this,U):new this.Collection(this,function(){return zt(e,void 0,!0)})},J.prototype.aboveOrEqual=function(e){return e==null?q(this,U):new this.Collection(this,function(){return zt(e,void 0,!1)})},J.prototype.below=function(e){return e==null?q(this,U):new this.Collection(this,function(){return zt(void 0,e,!1,!0)})},J.prototype.belowOrEqual=function(e){return e==null?q(this,U):new this.Collection(this,function(){return zt(void 0,e)})},J.prototype.startsWith=function(e){return typeof e==`string`?this.between(e,e+ct,!0,!0):q(this,lt)},J.prototype.startsWithIgnoreCase=function(e){return e===``?this.startsWith(e):Rt(this,function(e,t){return e.indexOf(t[0])===0},[e],ct)},J.prototype.equalsIgnoreCase=function(e){return Rt(this,function(e,t){return e===t[0]},[e],``)},J.prototype.anyOfIgnoreCase=function(){var e=A.apply(k,arguments);return e.length===0?Lt(this):Rt(this,function(e,t){return t.indexOf(e)!==-1},e,``)},J.prototype.startsWithAnyOfIgnoreCase=function(){var e=A.apply(k,arguments);return e.length===0?Lt(this):Rt(this,function(e,t){return t.some(function(t){return e.indexOf(t)===0})},e,ct)},J.prototype.anyOf=function(){var e,t,n=this,r=A.apply(k,arguments),i=this._cmp;try{r.sort(i)}catch{return q(this,U)}return r.length===0?Lt(this):((e=new this.Collection(this,function(){return zt(r[0],r[r.length-1])}))._ondirectionchange=function(e){i=e===`next`?n._ascending:n._descending,r.sort(i)},t=0,e._addAlgorithm(function(e,n,a){for(var o=e.key;0<i(o,r[t]);)if(++t===r.length)return n(a),!1;return i(o,r[t])===0||(n(function(){e.continue(r[t])}),!1)}),e)},J.prototype.notEqual=function(e){return this.inAnyRange([[-1/0,e],[e,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},J.prototype.noneOf=function(){var e=A.apply(k,arguments);if(e.length===0)return new this.Collection(this);try{e.sort(this._ascending)}catch{return q(this,U)}var t=e.reduce(function(e,t){return e?e.concat([[e[e.length-1][1],t]]):[[-1/0,t]]},null);return t.push([e[e.length-1],this.db._maxKey]),this.inAnyRange(t,{includeLowers:!1,includeUppers:!1})},J.prototype.inAnyRange=function(e,t){var n=this,r=this._cmp,i=this._ascending,a=this._descending,o=this._min,s=this._max;if(e.length===0)return Lt(this);if(!e.every(function(e){return e[0]!==void 0&&e[1]!==void 0&&i(e[0],e[1])<=0}))return q(this,`First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower`,N.InvalidArgument);var c=!t||!1!==t.includeLowers,l=t&&!0===t.includeUppers,u,d=i;function f(e,t){return d(e[0],t[0])}try{(u=e.reduce(function(e,t){for(var n=0,i=e.length;n<i;++n){var a=e[n];if(r(t[0],a[1])<0&&0<r(t[1],a[0])){a[0]=o(a[0],t[0]),a[1]=s(a[1],t[1]);break}}return n===i&&e.push(t),e},[])).sort(f)}catch{return q(this,U)}var p=0,m=l?function(e){return 0<i(e,u[p][1])}:function(e){return 0<=i(e,u[p][1])},h=c?function(e){return 0<a(e,u[p][0])}:function(e){return 0<=a(e,u[p][0])},g=m,t=new this.Collection(this,function(){return zt(u[0][0],u[u.length-1][1],!c,!l)});return t._ondirectionchange=function(e){d=e===`next`?(g=m,i):(g=h,a),u.sort(f)},t._addAlgorithm(function(e,t,r){for(var a,o=e.key;g(o);)if(++p===u.length)return t(r),!1;return!m(a=o)&&!h(a)||(n._cmp(o,u[p][1])===0||n._cmp(o,u[p][0])===0||t(function(){d===i?e.continue(u[p][0]):e.continue(u[p][1])}),!1)}),t},J.prototype.startsWithAnyOf=function(){var e=A.apply(k,arguments);return e.every(function(e){return typeof e==`string`})?e.length===0?Lt(this):this.inAnyRange(e.map(function(e){return[e,e+ct]})):q(this,`startsWithAnyOf() only works with strings`)};var Vt=J;function J(){}function Y(e){return B(function(t){return Ht(t),e(t.target.error),!1})}function Ht(e){e.stopPropagation&&e.stopPropagation(),e.preventDefault&&e.preventDefault()}var Ut=`storagemutated`,Wt=`x-storagemutated-1`,Gt=wt(null,Ut),Kt=(X.prototype._lock=function(){return v(!R.global),++this._reculock,this._reculock!==1||R.global||(R.lockOwnerFor=this),this},X.prototype._unlock=function(){if(v(!R.global),--this._reculock==0)for(R.global||(R.lockOwnerFor=null);0<this._blockedFuncs.length&&!this._locked();){var e=this._blockedFuncs.shift();try{at(e[1],e[0])}catch{}}return this},X.prototype._locked=function(){return this._reculock&&R.lockOwnerFor!==this},X.prototype.create=function(e){var t=this;if(this.mode){var n=this.db.idbdb,r=this.db._state.dbOpenError;if(v(!this.idbtrans),!e&&!n)switch(r&&r.name){case`DatabaseClosedError`:throw new N.DatabaseClosed(r);case`MissingAPIError`:throw new N.MissingAPI(r.message,r);default:throw new N.OpenFailed(r)}if(!this.active)throw new N.TransactionInactive;v(this._completion._state===null),(e=this.idbtrans=e||(this.db.core||n).transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})).onerror=B(function(n){Ht(n),t._reject(e.error)}),e.onabort=B(function(n){Ht(n),t.active&&t._reject(new N.Abort(e.error)),t.active=!1,t.on(`abort`).fire(n)}),e.oncomplete=B(function(){t.active=!1,t._resolve(),`mutatedParts`in e&&Gt.storagemutated.fire(e.mutatedParts)})}return this},X.prototype._promise=function(e,t,n){var r,i=this;return e===`readwrite`&&this.mode!==`readwrite`?H(new N.ReadOnly(`Transaction is readonly`)):this.active?this._locked()?new z(function(r,a){i._blockedFuncs.push([function(){i._promise(e,t,n).then(r,a)},R])}):n?Qe(function(){var e=new z(function(e,n){i._lock();var r=t(e,n,i);r&&r.then&&r.then(e,n)});return e.finally(function(){return i._unlock()}),e._lib=!0,e}):((r=new z(function(e,n){var r=t(e,n,i);r&&r.then&&r.then(e,n)}))._lib=!0,r):H(new N.TransactionInactive)},X.prototype._root=function(){return this.parent?this.parent._root():this},X.prototype.waitFor=function(e){var t,n=this._root(),r=z.resolve(e),i=(n._waitingFor?n._waitingFor=n._waitingFor.then(function(){return r}):(n._waitingFor=r,n._waitingQueue=[],t=n.idbtrans.objectStore(n.storeNames[0]),function e(){for(++n._spinCount;n._waitingQueue.length;)n._waitingQueue.shift()();n._waitingFor&&(t.get(-1/0).onsuccess=e)}()),n._waitingFor);return new z(function(e,t){r.then(function(t){return n._waitingQueue.push(B(e.bind(null,t)))},function(e){return n._waitingQueue.push(B(t.bind(null,e)))}).finally(function(){n._waitingFor===i&&(n._waitingFor=null)})})},X.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new N.Abort))},X.prototype.table=function(e){var t=this._memoizedTables||={};if(l(t,e))return t[e];var n=this.schema[e];if(n)return(n=new this.db.Table(e,n,this)).core=this.db.core.table(e),t[e]=n;throw new N.NotFound(`Table `+e+` not part of transaction`)},X);function X(){}function qt(e,t,n,r,i,a,o,s){return{name:e,keyPath:t,unique:n,multi:r,auto:i,compound:a,src:(n&&!o?`&`:``)+(r?`*`:``)+(i?`++`:``)+Jt(t),type:s}}function Jt(e){return typeof e==`string`?e:e?`[`+[].join.call(e,`+`)+`]`:``}function Yt(e,t,n){return{name:e,primKey:t,indexes:n,mappedClass:null,idxByName:(r=function(e){return[e.name,e]},n.reduce(function(e,t,n){return t=r(t,n),t&&(e[t[0]]=t[1]),e},{}))};var r}var Xt=function(e){try{return e.only([[]]),Xt=function(){return[[]]},[[]]}catch{return Xt=function(){return ct},ct}};function Zt(e){return e==null?function(){}:typeof e==`string`?(t=e).split(`.`).length===1?function(e){return e[t]}:function(e){return b(e,t)}:function(t){return b(t,e)};var t}function Qt(e){return[].slice.call(e)}var $t=0;function en(e){return e==null?`:id`:typeof e==`string`?e:`[${e.join(`+`)}]`}function tn(e,t,n){function r(e){if(e.type===3)return null;if(e.type===4)throw Error(`Cannot convert never type to IDBKeyRange`);var n=e.lower,r=e.upper,i=e.lowerOpen,e=e.upperOpen;return n===void 0?r===void 0?null:t.upperBound(r,!!e):r===void 0?t.lowerBound(n,!!i):t.bound(n,r,!!i,!!e)}function i(e){var t,n,i=e.name;return{name:i,schema:e,mutate:function(e){var t=e.trans,n=e.type,a=e.keys,o=e.values,s=e.range;return new Promise(function(e,c){e=B(e);var l=t.objectStore(i),u=l.keyPath==null,d=n===`put`||n===`add`;if(!d&&n!==`delete`&&n!==`deleteRange`)throw Error(`Invalid operation type: `+n);var f,p=(a||o||{length:1}).length;if(a&&o&&a.length!==o.length)throw Error(`Given keys array must have same length as given values array.`);if(p===0)return e({numFailures:0,failures:{},results:[],lastResult:void 0});function m(e){++_,Ht(e)}var h=[],g=[],_=0;if(n===`deleteRange`){if(s.type===4)return e({numFailures:_,failures:g,results:[],lastResult:void 0});s.type===3?h.push(f=l.clear()):h.push(f=l.delete(r(s)))}else{var u=d?u?[o,a]:[o,null]:[a,null],v=u[0],y=u[1];if(d)for(var b=0;b<p;++b)h.push(f=y&&y[b]!==void 0?l[n](v[b],y[b]):l[n](v[b])),f.onerror=m;else for(b=0;b<p;++b)h.push(f=l[n](v[b])),f.onerror=m}function x(t){t=t.target.result,h.forEach(function(e,t){return e.error!=null&&(g[t]=e.error)}),e({numFailures:_,failures:g,results:n===`delete`?a:h.map(function(e){return e.result}),lastResult:t})}f.onerror=function(e){m(e),x(e)},f.onsuccess=x})},getMany:function(e){var t=e.trans,n=e.keys;return new Promise(function(e,r){e=B(e);for(var a,o=t.objectStore(i),s=n.length,c=Array(s),l=0,u=0,d=function(t){t=t.target,c[t._pos]=t.result,++u===l&&e(c)},f=Y(r),p=0;p<s;++p)n[p]!=null&&((a=o.get(n[p]))._pos=p,a.onsuccess=d,a.onerror=f,++l);l===0&&e(c)})},get:function(e){var t=e.trans,n=e.key;return new Promise(function(e,r){e=B(e);var a=t.objectStore(i).get(n);a.onsuccess=function(t){return e(t.target.result)},a.onerror=Y(r)})},query:(t=c,n=l,function(e){return new Promise(function(a,o){a=B(a);var s,c,l,u,d=e.trans,f=e.values,p=e.limit,m=e.query,h=(h=e.direction)??`next`,g=p===1/0?void 0:p,_=m.index,m=m.range,d=d.objectStore(i),d=_.isPrimaryKey?d:d.index(_.name),_=r(m);if(p===0)return a({result:[]});n?(m={query:_,count:g,direction:h},(s=f?d.getAll(m):d.getAllKeys(m)).onsuccess=function(e){return a({result:e.target.result})},s.onerror=Y(o)):t&&h===`next`?((s=f?d.getAll(_,g):d.getAllKeys(_,g)).onsuccess=function(e){return a({result:e.target.result})},s.onerror=Y(o)):(c=0,l=!f&&`openKeyCursor`in d?d.openKeyCursor(_,h):d.openCursor(_,h),u=[],l.onsuccess=function(){var e=l.result;return!e||(u.push(f?e.value:e.primaryKey),++c===p)?a({result:u}):void e.continue()},l.onerror=Y(o))})}),openCursor:function(e){var t=e.trans,n=e.values,a=e.query,o=e.reverse,s=e.unique;return new Promise(function(e,c){e=B(e);var l=a.index,u=a.range,d=t.objectStore(i),d=l.isPrimaryKey?d:d.index(l.name),l=o?s?`prevunique`:`prev`:s?`nextunique`:`next`,f=!n&&`openKeyCursor`in d?d.openKeyCursor(r(u),l):d.openCursor(r(u),l);f.onerror=Y(c),f.onsuccess=B(function(n){var r,i,a,o,s=f.result;s?(s.___id=++$t,s.done=!1,r=s.continue.bind(s),i=(i=s.continuePrimaryKey)&&i.bind(s),a=s.advance.bind(s),o=function(){throw Error(`Cursor not stopped`)},s.trans=t,s.stop=s.continue=s.continuePrimaryKey=s.advance=function(){throw Error(`Cursor not started`)},s.fail=B(c),s.next=function(){var e=this,t=1;return this.start(function(){return t--?e.continue():e.stop()}).then(function(){return e})},s.start=function(e){function t(){if(f.result)try{e()}catch(e){s.fail(e)}else s.done=!0,s.start=function(){throw Error(`Cursor behind last entry`)},s.stop()}var n=new Promise(function(e,t){e=B(e),f.onerror=Y(t),s.fail=t,s.stop=function(t){s.stop=s.continue=s.continuePrimaryKey=s.advance=o,e(t)}});return f.onsuccess=B(function(e){f.onsuccess=t,t()}),s.continue=r,s.continuePrimaryKey=i,s.advance=a,t(),n},e(s)):e(null)},c)})},count:function(e){var t=e.query,n=e.trans,a=t.index,o=t.range;return new Promise(function(e,t){var s=n.objectStore(i),s=a.isPrimaryKey?s:s.index(a.name),c=r(o),c=c?s.count(c):s.count();c.onsuccess=B(function(t){return e(t.target.result)}),c.onerror=Y(t)})}}}o=n,s=Qt((n=e).objectStoreNames),u=0<s.length?o.objectStore(s[0]):{};var o,n={schema:{name:n.name,tables:s.map(function(e){return o.objectStore(e)}).map(function(e){var t=e.keyPath,n=e.autoIncrement,r=a(t),i={},r={name:e.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:t==null,compound:r,keyPath:t,autoIncrement:n,unique:!0,extractKey:Zt(t)},indexes:Qt(e.indexNames).map(function(t){return e.index(t)}).map(function(e){var t=e.name,n=e.unique,r=e.multiEntry,e=e.keyPath,t={name:t,compound:a(e),keyPath:e,unique:n,multiEntry:r,extractKey:Zt(e)};return i[en(e)]=t}),getIndexByKeyPath:function(e){return i[en(e)]}};return i[`:id`]=r.primaryKey,t!=null&&(i[en(t)]=r.primaryKey),r})},hasGetAll:0<s.length&&`getAll`in u&&!(typeof navigator<`u`&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:`getAllRecords`in u},s=n.schema,c=n.hasGetAll,l=n.hasIdb3Features,u=s.tables.map(i),d={};return u.forEach(function(e){return d[e.name]=e}),{stack:`dbcore`,transaction:e.transaction.bind(e),table:function(e){if(d[e])return d[e];throw Error(`Table '${e}' not found`)},MIN_KEY:-1/0,MAX_KEY:Xt(t),schema:s}}function nn(e,n,r,i){return r=r.IDBKeyRange,n=tn(n,r,i),{dbcore:e.dbcore.reduce(function(e,n){return n=n.create,t(t({},e),n(e))},n)}}function rn(e,t){var n=t.db,n=nn(e._middlewares,n,e._deps,t);e.core=n.dbcore,e.tables.forEach(function(t){var n=t.name;e.core.schema.tables.some(function(e){return e.name===n})&&(t.core=e.core.table(n),e[n]instanceof e.Table)&&(e[n].core=t.core)})}function an(e,t,n,r){n.forEach(function(n){var i=r[n];t.forEach(function(t){var r=function e(t,n){return m(t,n)||(t=s(t))&&e(t,n)}(t,n);(!r||`value`in r&&r.value===void 0)&&(t===e.Transaction.prototype||t instanceof e.Transaction?f(t,n,{get:function(){return this.table(n)},set:function(e){d(this,n,{value:e,writable:!0,configurable:!0,enumerable:!0})}}):t[n]=new e.Table(n,i))})})}function on(e,t){t.forEach(function(t){for(var n in t)t[n]instanceof e.Table&&delete t[n]})}function sn(e,t){return e._cfg.version-t._cfg.version}function cn(e,t,n,r){var a=e._dbSchema,o=(n.objectStoreNames.contains(`$meta`)&&!a.$meta&&(a.$meta=Yt(`$meta`,gn(``)[0],[]),e._storeNames.push(`$meta`)),e._createTransaction(`readwrite`,e._storeNames,a)),s=(o.create(n),o._completion.catch(r),o._reject.bind(o)),c=R.transless||R;Qe(function(){if(R.trans=o,R.transless=c,t!==0)return rn(e,n),l=t,((r=o).storeNames.includes(`$meta`)?r.table(`$meta`).get(`version`).then(function(e){return e??l}):z.resolve(l)).then(function(t){var r=e,a=t,s=o,c=n,l=[],t=r._versions,u=r._dbSchema=mn(0,r.idbdb,c);return(t=t.filter(function(e){return e._cfg.version>=a})).length===0?z.resolve():(t.forEach(function(e){l.push(function(){var t,n,o,l=u,d=e._cfg.dbschema,f=(hn(r,l,c),hn(r,d,c),u=r._dbSchema=d,un(l,d)),p=(f.add.forEach(function(e){dn(c,e[0],e[1].primKey,e[1].indexes)}),f.change.forEach(function(e){if(e.recreate)throw new N.Upgrade(`Not yet support for changing primary key`);var t=c.objectStore(e.name);e.add.forEach(function(e){return pn(t,e)}),e.change.forEach(function(e){t.deleteIndex(e.name),pn(t,e)}),e.del.forEach(function(e){return t.deleteIndex(e)})}),e._cfg.contentUpgrade);if(p&&e._cfg.version>a)return rn(r,c),s._memoizedTables={},t=S(d),f.del.forEach(function(e){t[e]=l[e]}),on(r,[r.Transaction.prototype]),an(r,[r.Transaction.prototype],i(t),t),s.schema=t,(n=ae(p))&&$e(),d=z.follow(function(){var e;(o=p(s))&&n&&(e=et.bind(null,null),o.then(e,e))}),o&&typeof o.then==`function`?z.resolve(o):d.then(function(){return o})}),l.push(function(t){var n=e._cfg.dbschema,i=t;[].slice.call(i.db.objectStoreNames).forEach(function(e){return n[e]==null&&i.db.deleteObjectStore(e)}),on(r,[r.Transaction.prototype]),an(r,[r.Transaction.prototype],r._storeNames,r._dbSchema),s.schema=r._dbSchema}),l.push(function(t){r.idbdb.objectStoreNames.contains(`$meta`)&&(Math.ceil(r.idbdb.version/10)===e._cfg.version?(r.idbdb.deleteObjectStore(`$meta`),delete r._dbSchema.$meta,r._storeNames=r._storeNames.filter(function(e){return e!==`$meta`})):t.objectStore(`$meta`).put(e._cfg.version,`version`))})}),function e(){return l.length?z.resolve(l.shift()(s.idbtrans)).then(e):z.resolve()}().then(function(){fn(u,c)}))}).catch(s);var r,l;i(a).forEach(function(e){dn(n,e,a[e].primKey,a[e].indexes)}),rn(e,n),z.follow(function(){return e.on.populate.fire(o)}).catch(s)})}function ln(e,t){fn(e._dbSchema,t),t.db.version%10!=0||t.objectStoreNames.contains(`$meta`)||t.db.createObjectStore(`$meta`).add(Math.ceil(t.db.version/10-1),`version`);var n=mn(0,e.idbdb,t);hn(e,e._dbSchema,t);for(var r=0,i=un(n,e._dbSchema).change;r<i.length;r++){var a=(e=>{if(e.change.length||e.recreate)return console.warn(`Unable to patch indexes of table ${e.name} because it has changes on the type of index or primary key.`),{value:void 0};var n=t.objectStore(e.name);e.add.forEach(function(t){I&&console.debug(`Dexie upgrade patch: Creating missing index ${e.name}.${t.src}`),pn(n,t)})})(i[r]);if(typeof a==`object`)return a.value}}function un(e,t){var n,r={del:[],add:[],change:[]};for(n in e)t[n]||r.del.push(n);for(n in t){var i=e[n],a=t[n];if(i){var o={name:n,def:a,recreate:!1,del:[],add:[],change:[]};if(``+(i.primKey.keyPath||``)!=``+(a.primKey.keyPath||``)||i.primKey.auto!==a.primKey.auto)o.recreate=!0,r.change.push(o);else{var s=i.idxByName,c=a.idxByName,l=void 0;for(l in s)c[l]||o.del.push(l);for(l in c){var u=s[l],d=c[l];u?u.src!==d.src&&o.change.push(d):o.add.push(d)}(0<o.del.length||0<o.add.length||0<o.change.length)&&r.change.push(o)}}else r.add.push([n,a])}return r}function dn(e,t,n,r){var i=e.db.createObjectStore(t,n.keyPath?{keyPath:n.keyPath,autoIncrement:n.auto}:{autoIncrement:n.auto});r.forEach(function(e){return pn(i,e)})}function fn(e,t){i(e).forEach(function(n){t.db.objectStoreNames.contains(n)||(I&&console.debug(`Dexie: Creating missing table`,n),dn(t,n,e[n].primKey,e[n].indexes))})}function pn(e,t){e.createIndex(t.name,t.keyPath,{unique:t.unique,multiEntry:t.multi})}function mn(e,t,n){var r={};return g(t.objectStoreNames,0).forEach(function(e){for(var t=n.objectStore(e),i=qt(Jt(c=t.keyPath),c||``,!0,!1,!!t.autoIncrement,c&&typeof c!=`string`,!0),a=[],o=0;o<t.indexNames.length;++o){var s=t.index(t.indexNames[o]),c=s.keyPath,s=qt(s.name,c,!!s.unique,!!s.multiEntry,!1,c&&typeof c!=`string`,!1);a.push(s)}r[e]=Yt(e,i,a)}),r}function hn(e,t,n){for(var i=n.db.objectStoreNames,a=0;a<i.length;++a){var o=i[a],s=n.objectStore(o);e._hasGetAll=`getAll`in s;for(var c=0;c<s.indexNames.length;++c){var l,u=s.indexNames[c],d=s.index(u).keyPath,d=typeof d==`string`?d:`[`+g(d).join(`+`)+`]`;t[o]&&(l=t[o].idxByName[d])&&(l.name=u,delete t[o].idxByName[d],t[o].idxByName[u]=l)}}typeof navigator<`u`&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&r.WorkerGlobalScope&&r instanceof r.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(e._hasGetAll=!1)}function gn(e){return e.split(`,`).map(function(e,t){var n=e.split(`:`),r=(r=n[1])?.trim(),n=(e=n[0].trim()).replace(/([&*]|\+\+)/g,``),i=/^\[/.test(n)?n.match(/^\[(.*)\]$/)[1].split(`+`):n;return qt(n,i||null,/\&/.test(e),/\*/.test(e),/\+\+/.test(e),a(i),t===0,r)})}vn.prototype._createTableSchema=Yt,vn.prototype._parseIndexSyntax=gn,vn.prototype._parseStoresSpec=function(e,t){var n=this;i(e).forEach(function(r){if(e[r]!==null){var i=n._parseIndexSyntax(e[r]),a=i.shift();if(!a)throw new N.Schema(`Invalid schema for table `+r+`: `+e[r]);if(a.unique=!0,a.multi)throw new N.Schema(`Primary key cannot be multiEntry*`);i.forEach(function(e){if(e.auto)throw new N.Schema(`Only primary key can be marked as autoIncrement (++)`);if(!e.keyPath)throw new N.Schema(`Index must have a name and cannot be an empty string`)}),a=n._createTableSchema(r,a,i),t[r]=a}})},vn.prototype.stores=function(e){var t=this.db,e=(this._cfg.storesSource=this._cfg.storesSource?o(this._cfg.storesSource,e):e,t._versions),n={},r={};return e.forEach(function(e){o(n,e._cfg.storesSource),r=e._cfg.dbschema={},e._parseStoresSpec(n,r)}),t._dbSchema=r,on(t,[t._allTables,t,t.Transaction.prototype]),an(t,[t._allTables,t,t.Transaction.prototype,this._cfg.tables],i(r),r),t._storeNames=i(r),this},vn.prototype.upgrade=function(e){return this._cfg.contentUpgrade=ye(this._cfg.contentUpgrade||P,e),this};var _n=vn;function vn(){}var yn=(()=>{var e,t,n;return typeof FinalizationRegistry<`u`&&typeof WeakRef<`u`?(e=new Set,t=new FinalizationRegistry(function(t){e.delete(t)}),{toArray:function(){return Array.from(e).map(function(e){return e.deref()}).filter(function(e){return e!==void 0})},add:function(n){var r=new WeakRef(n._novip);e.add(r),t.register(n._novip,r,r),e.size>n._options.maxConnections&&(r=e.values().next().value,e.delete(r),t.unregister(r))},remove:function(n){if(n)for(var r=e.values(),i=r.next();!i.done;){var a=i.value;if(a.deref()===n._novip)return e.delete(a),void t.unregister(a);i=r.next()}}}):(n=[],{toArray:function(){return n},add:function(e){n.push(e._novip)},remove:function(e){e&&(e=n.indexOf(e._novip))!==-1&&n.splice(e,1)}})})();function bn(e,t){var n=e._dbNamesDB;return n||(n=e._dbNamesDB=new Q(ut,{addons:[],indexedDB:e,IDBKeyRange:t})).version(1).stores({dbnames:`name`}),n.table(`dbnames`)}function xn(e){return e&&typeof e.databases==`function`}function Sn(e){return Qe(function(){return R.letThrough=!0,e()})}function Cn(e){return!(`from`in e)}var Z=function(e,t){var n;if(!this)return n=new Z,e&&`d`in e&&o(n,e),n;o(this,arguments.length?{d:1,from:e,to:1<arguments.length?t:e}:{d:0})};function wn(e,t,n){var r=W(t,n);if(!isNaN(r)){if(0<r)throw RangeError();if(Cn(e))return o(e,{from:t,to:n,d:1});var r=e.l,i=e.r;if(W(n,e.from)<0)return r?wn(r,t,n):e.l={from:t,to:n,d:1,l:null,r:null},On(e);if(0<W(t,e.to))return i?wn(i,t,n):e.r={from:t,to:n,d:1,l:null,r:null},On(e);W(t,e.from)<0&&(e.from=t,e.l=null,e.d=i?i.d+1:1),0<W(n,e.to)&&(e.to=n,e.r=null,e.d=e.l?e.l.d+1:1),t=!e.r,r&&!e.l&&Tn(e,r),i&&t&&Tn(e,i)}}function Tn(e,t){Cn(t)||function e(t,n){var r=n.from,i=n.l,a=n.r;wn(t,r,n.to),i&&e(t,i),a&&e(t,a)}(e,t)}function En(e,t){var n=Dn(t),r=n.next();if(!r.done)for(var i=r.value,a=Dn(e),o=a.next(i.from),s=o.value;!r.done&&!o.done;){if(W(s.from,i.to)<=0&&0<=W(s.to,i.from))return!0;W(i.from,s.from)<0?i=(r=n.next(s.from)).value:s=(o=a.next(i.from)).value}return!1}function Dn(e){var t=Cn(e)?null:{s:0,n:e};return{next:function(e){for(var n=0<arguments.length;t;)switch(t.s){case 0:if(t.s=1,n)for(;t.n.l&&W(e,t.n.from)<0;)t={up:t,n:t.n.l,s:1};else for(;t.n.l;)t={up:t,n:t.n.l,s:1};case 1:if(t.s=2,!n||W(e,t.n.to)<=0)return{value:t.n,done:!1};case 2:if(t.n.r){t.s=3,t={up:t,n:t.n.r,s:0};continue}case 3:t=t.up}return{done:!0}}}}function On(e){var n,r,i,a=((a=e.r)?.d||0)-((a=e.l)?.d||0),a=1<a?`r`:a<-1?`l`:``;a&&(n=a==`r`?`l`:`r`,r=t({},e),i=e[a],e.from=i.from,e.to=i.to,e[a]=i[a],r[a]=i[n],(e[n]=r).d=kn(r)),e.d=kn(e)}function kn(e){var t=e.r,e=e.l;return(t?e?Math.max(t.d,e.d):t.d:e?e.d:0)+1}function An(e,t){return i(t).forEach(function(n){e[n]?Tn(e[n],t[n]):e[n]=function e(t){var n,r,i={};for(n in t)l(t,n)&&(r=t[n],i[n]=!r||typeof r!=`object`||T.has(r.constructor)?r:e(r));return i}(t[n])}),e}function jn(e,t){return e.all||t.all||Object.keys(e).some(function(n){return t[n]&&En(t[n],e[n])})}u(Z.prototype,((j={add:function(e){return Tn(this,e),this},addKey:function(e){return wn(this,e,e),this},addKeys:function(e){var t=this;return e.forEach(function(e){return wn(t,e,e)}),this},hasKey:function(e){var t=Dn(this).next(e).value;return t&&W(t.from,e)<=0&&0<=W(t.to,e)}})[D]=function(){return Dn(this)},j));var Mn={},Nn={},Pn=!1;function Fn(e){An(Nn,e),Pn||(Pn=!0,setTimeout(function(){Pn=!1,In(Nn,!(Nn={}))},0))}function In(e,t){t===void 0&&(t=!1);var n=new Set;if(e.all)for(var r=0,i=Object.values(Mn);r<i.length;r++)Ln(s=i[r],e,n,t);else for(var a in e){var o,s,a=/^idb\:\/\/(.*)\/(.*)\//.exec(a);a&&(o=a[1],a=a[2],s=Mn[`idb://${o}/${a}`])&&Ln(s,e,n,t)}n.forEach(function(e){return e()})}function Ln(e,t,n,r){for(var i=[],a=0,o=Object.entries(e.queries.query);a<o.length;a++){for(var s=o[a],c=s[0],l=[],u=0,d=s[1];u<d.length;u++){var f=d[u];jn(t,f.obsSet)?f.subscribers.forEach(function(e){return n.add(e)}):r&&l.push(f)}r&&i.push([c,l])}if(r)for(var p=0,m=i;p<m.length;p++){var h=m[p],c=h[0],l=h[1];e.queries.query[c]=l}}function Rn(e){var t=e._state,n=e._deps.indexedDB;if(t.isBeingOpened||e.idbdb)return t.dbReadyPromise.then(function(){return t.dbOpenError?H(t.dbOpenError):e});t.isBeingOpened=!0,t.dbOpenError=null,t.openComplete=!1;var r=t.openCanceller,a=Math.round(10*e.verno),o=!1;function s(){if(t.openCanceller!==r)throw new N.DatabaseClosed(`db.open() was cancelled`)}function c(){return new z(function(r,l){if(s(),!n)throw new N.MissingAPI;var u=e.name,p=t.autoSchema||!a?n.open(u):n.open(u,a);if(!p)throw new N.MissingAPI;p.onerror=Y(l),p.onblocked=B(e._fireOnBlocked),p.onupgradeneeded=B(function(r){var i;d=p.transaction,t.autoSchema&&!e._options.allowEmptyDB?(p.onerror=Ht,d.abort(),p.result.close(),(i=n.deleteDatabase(u)).onsuccess=i.onerror=B(function(){l(new N.NoSuchDatabase(`Database ${u} doesnt exist`))})):(d.onerror=Y(l),i=r.oldVersion>2**62?0:r.oldVersion,f=i<1,e.idbdb=p.result,o&&ln(e,d),cn(e,i/10,d,l))},l),p.onsuccess=B(function(){d=null;var n,s,l,m,h,_,v=e.idbdb=p.result,y=g(v.objectStoreNames);if(0<y.length)try{var b=v.transaction((h=y).length===1?h[0]:h,`readonly`);if(t.autoSchema)_=v,m=b,(l=e).verno=_.version/10,m=l._dbSchema=mn(0,_,m),l._storeNames=g(_.objectStoreNames,0),an(l,[l._allTables],i(m),m);else if(hn(e,e._dbSchema,b),s=b,((s=un(mn(0,(n=e).idbdb,s),n._dbSchema)).add.length||s.change.some(function(e){return e.add.length||e.change.length}))&&!o)return console.warn(`Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this.`),v.close(),a=v.version+1,o=!0,r(c());rn(e,b)}catch{}yn.add(e),v.onversionchange=B(function(n){t.vcFired=!0,e.on(`versionchange`).fire(n)}),v.onclose=B(function(){e.close({disableAutoOpen:!1})}),f&&(y=e._deps,h=u,xn(_=y.indexedDB)||h===ut||bn(_,y.IDBKeyRange).put({name:h}).catch(P)),r()},l)}).catch(function(e){switch(e?.name){case`UnknownError`:if(0<t.PR1398_maxLoop)return t.PR1398_maxLoop--,console.warn(`Dexie: Workaround for Chrome UnknownError on open()`),c();break;case`VersionError`:if(0<a)return a=0,c()}return z.reject(e)})}var l,u=t.dbReadyResolve,d=null,f=!1;return z.race([r,(typeof navigator>`u`?z.resolve():!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent)&&indexedDB.databases?new Promise(function(e){function t(){return indexedDB.databases().finally(e)}l=setInterval(t,100),t()}).finally(function(){return clearInterval(l)}):Promise.resolve()).then(c)]).then(function(){return s(),t.onReadyBeingFired=[],z.resolve(Sn(function(){return e.on.ready.fire(e.vip)})).then(function n(){var r;if(0<t.onReadyBeingFired.length)return r=t.onReadyBeingFired.reduce(ye,P),t.onReadyBeingFired=[],z.resolve(Sn(function(){return r(e.vip)})).then(n)})}).finally(function(){t.openCanceller===r&&(t.onReadyBeingFired=null,t.isBeingOpened=!1)}).catch(function(n){t.dbOpenError=n;try{d&&d.abort()}catch{}return r===t.openCanceller&&e._close(),H(n)}).finally(function(){t.openComplete=!0,u()}).then(function(){var t;return f&&(t={},e.tables.forEach(function(n){n.schema.indexes.forEach(function(r){r.name&&(t[`idb://${e.name}/${n.name}/${r.name}`]=new Z(-1/0,[[[]]]))}),t[`idb://${e.name}/${n.name}/`]=t[`idb://${e.name}/${n.name}/:dels`]=new Z(-1/0,[[[]]])}),Gt(Ut).fire(t),In(t,!0)),e})}function zn(e){function t(t){return e.next(t)}var n=i(t),r=i(function(t){return e.throw(t)});function i(e){return function(t){var t=e(t),i=t.value;return t.done?i:i&&typeof i.then==`function`?i.then(n,r):a(i)?Promise.all(i).then(n,r):n(i)}}return i(t)()}function Bn(e,t,n){for(var r=a(e)?e.slice():[e],i=0;i<n;++i)r.push(t);return r}var Vn={stack:`dbcore`,name:`VirtualIndexMiddleware`,level:1,create:function(e){return t(t({},e),{table:function(n){var r=e.table(n),n=r.schema,i={},a=[];function o(e,n,r){var s=en(e),c=i[s]=i[s]||[],l=e==null?0:typeof e==`string`?1:e.length,u=0<n,s=t(t({},r),{name:u?`${s}(virtual-from:${r.name})`:r.name,lowLevelIndex:r,isVirtual:u,keyTail:n,keyLength:l,extractKey:Zt(e),unique:!u&&r.unique});return c.push(s),s.isPrimaryKey||a.push(s),1<l&&o(l===2?e[0]:e.slice(0,l-1),n+1,r),c.sort(function(e,t){return e.keyTail-t.keyTail}),s}var s=o(n.primaryKey.keyPath,0,n.primaryKey);i[`:id`]=[s];for(var c=0,l=n.indexes;c<l.length;c++){var u=l[c];o(u.keyPath,0,u)}function d(n){var r,i=n.query.index;return i.isVirtual?t(t({},n),{query:{index:i.lowLevelIndex,range:(r=n.query.range,i=i.keyTail,{type:r.type===1?2:r.type,lower:Bn(r.lower,r.lowerOpen?e.MAX_KEY:e.MIN_KEY,i),lowerOpen:!0,upper:Bn(r.upper,r.upperOpen?e.MIN_KEY:e.MAX_KEY,i),upperOpen:!0})}}):n}return t(t({},r),{schema:t(t({},n),{primaryKey:s,indexes:a,getIndexByKeyPath:function(e){return(e=i[en(e)])&&e[0]}}),count:function(e){return r.count(d(e))},query:function(e){return r.query(d(e))},openCursor:function(t){var n=t.query.index,i=n.keyTail,a=n.keyLength;return n.isVirtual?r.openCursor(d(t)).then(function(e){return e&&o(e)}):r.openCursor(t);function o(n){return Object.create(n,{continue:{value:function(r){r==null?t.unique?n.continue(n.key.slice(0,a).concat(t.reverse?e.MIN_KEY:e.MAX_KEY,i)):n.continue():n.continue(Bn(r,t.reverse?e.MAX_KEY:e.MIN_KEY,i))}},continuePrimaryKey:{value:function(t,r){n.continuePrimaryKey(Bn(t,e.MAX_KEY,i),r)}},primaryKey:{get:function(){return n.primaryKey}},key:{get:function(){var e=n.key;return a===1?e[0]:e.slice(0,a)}},value:{get:function(){return n.value}}})}}})}})}};function Hn(e,t,n,r){return n||={},r||=``,i(e).forEach(function(i){var a,o,s;l(t,i)?(a=e[i],o=t[i],typeof a==`object`&&typeof o==`object`&&a&&o?(s=E(a))===E(o)?s===`Object`?Hn(a,o,n,r+i+`.`):a!==o&&(n[r+i]=t[i]):n[r+i]=t[i]:a!==o&&(n[r+i]=t[i])):n[r+i]=void 0}),i(t).forEach(function(i){l(e,i)||(n[r+i]=t[i])}),n}function Un(e,t){return t.type===`delete`?t.keys:t.keys||t.values.map(e.extractKey)}var Wn={stack:`dbcore`,name:`HooksMiddleware`,level:2,create:function(e){return t(t({},e),{table:function(r){var i=e.table(r),a=i.schema.primaryKey;return t(t({},i),{mutate:function(e){var o=R.trans,s=o.table(r).hook,c=s.deleting,u=s.creating,d=s.updating;switch(e.type){case`add`:if(u.fire===P)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`put`:if(u.fire===P&&d.fire===P)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`delete`:if(c.fire===P)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`deleteRange`:if(c.fire===P)break;return o._promise(`readwrite`,function(){return function e(n,r,o){return i.query({trans:n,values:!1,query:{index:a,range:r},limit:o}).then(function(i){var a=i.result;return f({type:`delete`,keys:a,trans:n}).then(function(i){return 0<i.numFailures?Promise.reject(i.failures[0]):a.length<o?{failures:[],numFailures:0,lastResult:void 0}:e(n,t(t({},r),{lower:a[a.length-1],lowerOpen:!0}),o)})})}(e.trans,e.range,1e4)},!0)}return i.mutate(e);function f(e){var r,o,s,f=R.trans,p=e.keys||Un(a,e);if(p)return(e=e.type===`add`||e.type===`put`?t(t({},e),{keys:p}):t({},e)).type!==`delete`&&(e.values=n([],e.values,!0)),e.keys&&=n([],e.keys,!0),r=i,s=p,((o=e).type===`add`?Promise.resolve([]):r.getMany({trans:o.trans,keys:s,cache:`immutable`})).then(function(t){var n=p.map(function(n,r){var i,o,s,p=t[r],m={onerror:null,onsuccess:null};return e.type===`delete`?c.fire.call(m,n,p,f):e.type===`add`||p===void 0?(i=u.fire.call(m,n,e.values[r],f),n==null&&i!=null&&(e.keys[r]=n=i,a.outbound||x(e.values[r],a.keyPath,n))):(i=Hn(p,e.values[r]),(o=d.fire.call(m,i,n,p,f))&&(s=e.values[r],Object.keys(o).forEach(function(e){l(s,e)?s[e]=o[e]:x(s,e,o[e])}))),m});return i.mutate(e).then(function(r){for(var i=r.failures,a=r.results,o=r.numFailures,r=r.lastResult,s=0;s<p.length;++s){var c=(a||p)[s],l=n[s];c==null?l.onerror&&l.onerror(i[s]):l.onsuccess&&l.onsuccess(e.type===`put`&&t[s]?e.values[s]:c)}return{failures:i,results:a,numFailures:o,lastResult:r}}).catch(function(e){return n.forEach(function(t){return t.onerror&&t.onerror(e)}),Promise.reject(e)})});throw Error(`Keys missing`)}}})}})}};function Gn(e,t,n){try{if(!t||t.keys.length<e.length)return null;for(var r=[],i=0,a=0;i<t.keys.length&&a<e.length;++i)W(t.keys[i],e[a])===0&&(r.push(n?ne(t.values[i]):t.values[i]),++a);return r.length===e.length?r:null}catch{return null}}var Kn={stack:`dbcore`,level:-1,create:function(e){return{table:function(n){var r=e.table(n);return t(t({},r),{getMany:function(e){var t;return e.cache?(t=Gn(e.keys,e.trans._cache,e.cache===`clone`))?z.resolve(t):r.getMany(e).then(function(t){return e.trans._cache={keys:e.keys,values:e.cache===`clone`?ne(t):t},t}):r.getMany(e)},mutate:function(e){return e.type!==`add`&&(e.trans._cache=null),r.mutate(e)}})}}}};function qn(e,t){return e.trans.mode===`readonly`&&!!e.subscr&&!e.trans.explicit&&e.trans.db._options.cache!==`disabled`&&!t.schema.primaryKey.outbound}function Jn(e,t){switch(e){case`query`:return t.values&&!t.unique;case`get`:case`getMany`:case`count`:case`openCursor`:return!1}}var Yn={stack:`dbcore`,level:0,name:`Observability`,create:function(e){var n=e.schema.name,r=new Z(e.MIN_KEY,e.MAX_KEY);return t(t({},e),{transaction:function(t,n,r){if(R.subscr&&n!==`readonly`)throw new N.ReadOnly(`Readwrite transaction in liveQuery context. Querier source: ${R.querier}`);return e.transaction(t,n,r)},table:function(o){function s(t){var t=t.query;return[t.index,new Z((t=t.range).lower??e.MIN_KEY,t.upper??e.MAX_KEY)]}var c=e.table(o),l=c.schema,u=l.primaryKey,d=l.indexes,f=u.extractKey,p=u.outbound,m=u.autoIncrement&&d.filter(function(e){return e.compound&&e.keyPath.includes(u.keyPath)}),h=t(t({},c),{mutate:function(t){function i(e){return e=`idb://${n}/${o}/${e}`,h[e]||(h[e]=new Z)}var s,d,f,p=t.trans,h=t.mutatedParts||={},g=i(``),_=i(`:dels`),v=t.type,y=t.type===`deleteRange`?[t.range]:t.type===`delete`?[t.keys]:t.values.length<50?[Un(u,t).filter(function(e){return e}),t.values]:[],b=y[0],y=y[1],x=t.trans._cache;return a(b)?(g.addKeys(b),(v=v===`delete`||b.length===y.length?Gn(b,x):null)||_.addKeys(b),(v||y)&&(s=i,d=v,f=y,l.indexes.forEach(function(e){var t=s(e.name||``);function n(t){return t==null?null:e.extractKey(t)}function r(n){e.multiEntry&&a(n)?n.forEach(function(e){return t.addKey(e)}):t.addKey(n)}(d||f).forEach(function(e,t){var i=d&&n(d[t]),t=f&&n(f[t]);W(i,t)!==0&&(i!=null&&r(i),t!=null)&&r(t)})}))):b?(y={from:(x=b.lower)??e.MIN_KEY,to:(v=b.upper)??e.MAX_KEY},_.add(y),g.add(y)):(g.add(r),_.add(r),l.indexes.forEach(function(e){return i(e.name).add(r)})),c.mutate(t).then(function(e){return!b||t.type!==`add`&&t.type!==`put`||(g.addKeys(e.results),m&&m.forEach(function(n){for(var r=t.values.map(function(e){return n.extractKey(e)}),a=n.keyPath.findIndex(function(e){return e===u.keyPath}),o=0,s=e.results.length;o<s;++o)r[o][a]=e.results[o];i(n.name).addKeys(r)})),p.mutatedParts=An(p.mutatedParts||{},h),e})}}),g={get:function(e){return[u,new Z(e.key)]},getMany:function(e){return[u,new Z().addKeys(e.keys)]},count:s,query:s,openCursor:s};return i(g).forEach(function(e){h[e]=function(i){var a=R.subscr,s=!!a,l=qn(R,c)&&Jn(e,i)?i.obsSet={}:a;if(s){var u,a=function(e){return e=`idb://${n}/${o}/${e}`,l[e]||(l[e]=new Z)},d=a(``),m=a(`:dels`),s=g[e](i),h=s[0],s=s[1];if((e===`query`&&h.isPrimaryKey&&!i.values?m:a(h.name||``)).add(s),!h.isPrimaryKey){if(e!==`count`)return u=e===`query`&&p&&i.values&&c.query(t(t({},i),{values:!1})),c[e].apply(this,arguments).then(function(t){if(e===`query`){if(p&&i.values)return u.then(function(e){return e=e.result,d.addKeys(e),t});var n=i.values?t.result.map(f):t.result;(i.values?d:m).addKeys(n)}else{var r,a;if(e===`openCursor`)return a=i.values,(r=t)&&Object.create(r,{key:{get:function(){return m.addKey(r.primaryKey),r.key}},primaryKey:{get:function(){var e=r.primaryKey;return m.addKey(e),e}},value:{get:function(){return a&&d.addKey(r.primaryKey),r.value}}})}return t});m.add(r)}}return c[e].apply(this,arguments)}}),h}})}};function Xn(e,n,r){var i;return r.numFailures===0?n:n.type===`deleteRange`||(i=n.keys?n.keys.length:`values`in n&&n.values?n.values.length:1,r.numFailures===i)?null:(i=t({},n),a(i.keys)&&(i.keys=i.keys.filter(function(e,t){return!(t in r.failures)})),`values`in i&&a(i.values)&&(i.values=i.values.filter(function(e,t){return!(t in r.failures)})),i)}function Zn(e,t){return n=e,((r=t).lower===void 0||(r.lowerOpen?0<W(n,r.lower):0<=W(n,r.lower)))&&(n=e,(r=t).upper===void 0||(r.upperOpen?W(n,r.upper)<0:W(n,r.upper)<=0));var n,r}function Qn(e,t,n,r,i,o){var s,c,l,u,d,f,p;return!n||n.length===0||(s=t.query.index,c=s.multiEntry,l=t.query.range,u=r.schema.primaryKey.extractKey,d=s.extractKey,f=(s.lowLevelIndex||s).extractKey,(r=n.reduce(function(e,n){var r=e,i=[];if(n.type===`add`||n.type===`put`)for(var o=new Z,s=n.values.length-1;0<=s;--s){var f,p=n.values[s],m=u(p);!o.hasKey(m)&&(f=d(p),c&&a(f)?f.some(function(e){return Zn(e,l)}):Zn(f,l))&&(o.addKey(m),i.push(p))}switch(n.type){case`add`:var h=new Z().addKeys(t.values?e.map(function(e){return u(e)}):e),r=e.concat(t.values?i.filter(function(e){return e=u(e),!h.hasKey(e)&&(h.addKey(e),!0)}):i.map(function(e){return u(e)}).filter(function(e){return!h.hasKey(e)&&(h.addKey(e),!0)}));break;case`put`:var g=new Z().addKeys(n.values.map(function(e){return u(e)}));r=e.filter(function(e){return!g.hasKey(t.values?u(e):e)}).concat(t.values?i:i.map(function(e){return u(e)}));break;case`delete`:var _=new Z().addKeys(n.keys);r=e.filter(function(e){return!_.hasKey(t.values?u(e):e)});break;case`deleteRange`:var v=n.range;r=e.filter(function(e){return!Zn(u(e),v)})}return r},e))===e)?e:(p=function(e,t){return W(f(e),f(t))||W(u(e),u(t))},r.sort(t.direction===`prev`||t.direction===`prevunique`?function(e,t){return p(t,e)}:p),t.limit&&t.limit<1/0&&(r.length>t.limit?r.length=t.limit:e.length===t.limit&&r.length<t.limit&&(i.dirty=!0)),o?Object.freeze(r):r)}function $n(e,t){return W(e.lower,t.lower)===0&&W(e.upper,t.upper)===0&&!!e.lowerOpen==!!t.lowerOpen&&!!e.upperOpen==!!t.upperOpen}function er(e,t){return((e,t,n,r)=>{if(e===void 0)return t===void 0?0:-1;if(t===void 0)return 1;if((e=W(e,t))===0){if(n&&r)return 0;if(n)return 1;if(r)return-1}return e})(e.lower,t.lower,e.lowerOpen,t.lowerOpen)<=0&&0<=((e,t,n,r)=>{if(e===void 0)return t===void 0?0:1;if(t===void 0)return-1;if((e=W(e,t))===0){if(n&&r)return 0;if(n)return-1;if(r)return 1}return e})(e.upper,t.upper,e.upperOpen,t.upperOpen)}function tr(e,t,n,r){e.subscribers.add(n),r.addEventListener(`abort`,function(){var r,i;e.subscribers.delete(n),e.subscribers.size===0&&(r=e,i=t,setTimeout(function(){r.subscribers.size===0&&O(i,r)},3e3))})}var nr={stack:`dbcore`,level:0,name:`Cache`,create:function(e){var n=e.schema.name;return t(t({},e),{transaction:function(t,r,i){var a,o,s=e.transaction(t,r,i);return r===`readwrite`&&(i=(a=new AbortController).signal,s.addEventListener(`abort`,(o=function(i){return function(){if(a.abort(),r===`readwrite`){for(var o=new Set,c=0,l=t;c<l.length;c++){var u=l[c],d=Mn[`idb://${n}/${u}`];if(d){var f=e.table(u),p=d.optimisticOps.filter(function(e){return e.trans===s});if(s._explicit&&i&&s.mutatedParts)for(var m=0,h=Object.values(d.queries.query);m<h.length;m++)for(var g=0,_=(b=h[m]).slice();g<_.length;g++)jn((x=_[g]).obsSet,s.mutatedParts)&&(O(b,x),x.subscribers.forEach(function(e){return o.add(e)}));else if(0<p.length){d.optimisticOps=d.optimisticOps.filter(function(e){return e.trans!==s});for(var v=0,y=Object.values(d.queries.query);v<y.length;v++)for(var b,x,S,C=0,ee=(b=y[v]).slice();C<ee.length;C++)(x=ee[C]).res!=null&&s.mutatedParts&&(i&&!x.dirty?(S=Object.isFrozen(x.res),S=Qn(x.res,x.req,p,f,x,S),x.dirty?(O(b,x),x.subscribers.forEach(function(e){return o.add(e)})):S!==x.res&&(x.res=S,x.promise=z.resolve({result:S}))):(x.dirty&&O(b,x),x.subscribers.forEach(function(e){return o.add(e)})))}}}o.forEach(function(e){return e()})}}})(!1),{signal:i}),s.addEventListener(`error`,o(!1),{signal:i}),s.addEventListener(`complete`,o(!0),{signal:i})),s},table:function(r){var i=e.table(r),a=i.schema.primaryKey;return t(t({},i),{mutate:function(e){var o,s=R.trans;return!a.outbound&&s.db._options.cache!==`disabled`&&!s.explicit&&s.idbtrans.mode===`readwrite`&&(o=Mn[`idb://${n}/${r}`])?(s=i.mutate(e),e.type!==`add`&&e.type!==`put`||!(50<=e.values.length||Un(a,e).some(function(e){return e==null}))?(o.optimisticOps.push(e),e.mutatedParts&&Fn(e.mutatedParts),s.then(function(t){0<t.numFailures&&(O(o.optimisticOps,e),(t=Xn(0,e,t))&&o.optimisticOps.push(t),e.mutatedParts)&&Fn(e.mutatedParts)}),s.catch(function(){O(o.optimisticOps,e),e.mutatedParts&&Fn(e.mutatedParts)})):s.then(function(n){var r=Xn(0,t(t({},e),{values:e.values.map(function(e,r){var i;return n.failures[r]?e:(x(i=(i=a.keyPath)!=null&&i.includes(`.`)?ne(e):t({},e),a.keyPath,n.results[r]),i)})}),n);o.optimisticOps.push(r),queueMicrotask(function(){return e.mutatedParts&&Fn(e.mutatedParts)})}),s):i.mutate(e)},query:function(e){var t,a,o,s,c,l,u;return qn(R,i)&&Jn(`query`,e)?(t=(o=R.trans)?.db._options.cache===`immutable`,a=(o=R).requery,o=o.signal,l=((e,t,n,r)=>{var i=Mn[`idb://${e}/${t}`];if(!i)return[];if(!(e=i.queries[n]))return[null,!1,i,null];var a=e[(r.query?r.query.index.name:null)||``];if(!a)return[null,!1,i,null];switch(n){case`query`:var o=(s=r.direction)??`next`,s=a.find(function(e){return e.req.limit===r.limit&&e.req.values===r.values&&(e.req.direction??`next`)===o&&$n(e.req.query.range,r.query.range)});return s?[s,!0,i,a]:[a.find(function(e){return(`limit`in e.req?e.req.limit:1/0)>=r.limit&&(e.req.direction??`next`)===o&&(!r.values||e.req.values)&&er(e.req.query.range,r.query.range)}),!1,i,a];case`count`:return s=a.find(function(e){return $n(e.req.query.range,r.query.range)}),[s,!!s,i,a]}})(n,r,`query`,e),u=l[0],s=l[2],c=l[3],u&&l[1]?u.obsSet=e.obsSet:(l=i.query(e).then(function(e){var n=e.result;if(u&&(u.res=n),t){for(var r=0,i=n.length;r<i;++r)Object.freeze(n[r]);Object.freeze(n)}else e.result=ne(n);return e}).catch(function(e){return c&&u&&O(c,u),Promise.reject(e)}),u={obsSet:e.obsSet,promise:l,subscribers:new Set,type:`query`,req:e,dirty:!1},c?c.push(u):(c=[u],(s||=Mn[`idb://${n}/${r}`]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}).queries.query[e.query.index.name||``]=c)),tr(u,c,a,o),u.promise.then(function(n){return{result:Qn(n.result,e,s?.optimisticOps,i,u,t)}})):i.query(e)}})}})}};function rr(e,t){return new Proxy(e,{get:function(e,n,r){return n===`db`?t:Reflect.get(e,n,r)}})}$.prototype.version=function(e){if(isNaN(e)||e<.1)throw new N.Type(`Given version is not a positive number`);if(e=Math.round(10*e)/10,this.idbdb||this._state.isBeingOpened)throw new N.Schema(`Cannot add version when database is open`);this.verno=Math.max(this.verno,e);var t=this._versions,n=t.filter(function(t){return t._cfg.version===e})[0];return n||(n=new this.Version(e),t.push(n),t.sort(sn),n.stores({}),this._state.autoSchema=!1),n},$.prototype._whenReady=function(e){var t=this;return this.idbdb&&(this._state.openComplete||R.letThrough||this._vip)?e():new z(function(e,n){if(t._state.openComplete)return n(new N.DatabaseClosed(t._state.dbOpenError));if(!t._state.isBeingOpened){if(!t._state.autoOpen)return void n(new N.DatabaseClosed);t.open().catch(P)}t._state.dbReadyPromise.then(e,n)}).then(e)},$.prototype.use=function(e){var t=e.stack,n=e.create,r=e.level,e=e.name,i=(e&&this.unuse({stack:t,name:e}),this._middlewares[t]||(this._middlewares[t]=[]));return i.push({stack:t,create:n,level:r??10,name:e}),i.sort(function(e,t){return e.level-t.level}),this},$.prototype.unuse=function(e){var t=e.stack,n=e.name,r=e.create;return t&&this._middlewares[t]&&(this._middlewares[t]=this._middlewares[t].filter(function(e){return r?e.create!==r:!!n&&e.name!==n})),this},$.prototype.open=function(){var e=this;return at(L,function(){return Rn(e)})},$.prototype._close=function(){this.on.close.fire(new CustomEvent(`close`));var e=this._state;if(yn.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}e.isBeingOpened||(e.dbReadyPromise=new z(function(t){e.dbReadyResolve=t}),e.openCanceller=new z(function(t,n){e.cancelOpen=n}))},$.prototype.close=function(e){var e=(e===void 0?{disableAutoOpen:!0}:e).disableAutoOpen,t=this._state;e?(t.isBeingOpened&&t.cancelOpen(new N.DatabaseClosed),this._close(),t.autoOpen=!1,t.dbOpenError=new N.DatabaseClosed):(this._close(),t.autoOpen=this._options.autoOpen||t.isBeingOpened,t.openComplete=!1,t.dbOpenError=null)},$.prototype.delete=function(e){var t=this,n=(e===void 0&&(e={disableAutoOpen:!0}),0<arguments.length&&typeof arguments[0]!=`object`),r=this._state;return new z(function(i,a){function o(){t.close(e);var n=t._deps.indexedDB.deleteDatabase(t.name);n.onsuccess=B(function(){var e=t._deps,n=t.name,r;xn(r=e.indexedDB)||n===ut||bn(r,e.IDBKeyRange).delete(n).catch(P),i()}),n.onerror=Y(a),n.onblocked=t._fireOnBlocked}if(n)throw new N.InvalidArgument(`Invalid closeOptions argument to db.delete()`);r.isBeingOpened?r.dbReadyPromise.then(o):o()})},$.prototype.backendDB=function(){return this.idbdb},$.prototype.isOpen=function(){return this.idbdb!==null},$.prototype.hasBeenClosed=function(){var e=this._state.dbOpenError;return e&&e.name===`DatabaseClosed`},$.prototype.hasFailed=function(){return this._state.dbOpenError!==null},$.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty($.prototype,"tables",{get:function(){var e=this;return i(this._allTables).map(function(t){return e._allTables[t]})},enumerable:!1,configurable:!0}),$.prototype.transaction=function(){var e=function(e,t,n){var r=arguments.length;if(r<2)throw new N.InvalidArgument(`Too few arguments`);for(var i=Array(r-1);--r;)i[r-1]=arguments[r];return n=i.pop(),[e,ee(i),n]}.apply(this,arguments);return this._transaction.apply(this,e)},$.prototype._transaction=function(e,t,n){var r,i,a=this,o=R.trans,s=(o&&o.db===this&&e.indexOf(`!`)===-1||(o=null),e.indexOf(`?`)!==-1);e=e.replace(`!`,``).replace(`?`,``);try{if(i=t.map(function(e){if(e=e instanceof a.Table?e.name:e,typeof e!=`string`)throw TypeError(`Invalid table argument to Dexie.transaction(). Only Table or String are allowed`);return e}),e==`r`||e===dt)r=dt;else{if(e!=`rw`&&e!=ft)throw new N.InvalidArgument(`Invalid transaction mode: `+e);r=ft}if(o){if(o.mode===dt&&r===ft){if(!s)throw new N.SubTransaction(`Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY`);o=null}o&&i.forEach(function(e){if(o&&o.storeNames.indexOf(e)===-1){if(!s)throw new N.SubTransaction(`Table `+e+` not included in parent transaction.`);o=null}}),s&&o&&!o.active&&(o=null)}}catch(e){return o?o._promise(null,function(t,n){n(e)}):H(e)}var c=function e(t,n,r,i,a){return z.resolve().then(function(){var o=R.transless||R,s=t._createTransaction(n,r,t._dbSchema,i),o=(s.explicit=!0,{trans:s,transless:o});if(i)s.idbtrans=i.idbtrans;else try{s.create(),s.idbtrans._explicit=!0,t._state.PR1398_maxLoop=3}catch(i){return i.name===ue.InvalidState&&t.isOpen()&&0<--t._state.PR1398_maxLoop?(console.warn(`Dexie: Need to reopen db`),t.close({disableAutoOpen:!1}),t.open().then(function(){return e(t,n,r,null,a)})):H(i)}var c,l=ae(a),o=(l&&$e(),z.follow(function(){var e;(c=a.call(s,s))&&(l?(e=et.bind(null,null),c.then(e,e)):typeof c.next==`function`&&typeof c.throw==`function`&&(c=zn(c)))},o));return(c&&typeof c.then==`function`?z.resolve(c).then(function(e){return s.active?e:H(new N.PrematureCommit(`Transaction committed too early. See http://bit.ly/2kdckMn`))}):o.then(function(){return c})).then(function(e){return i&&s._resolve(),s._completion.then(function(){return e})}).catch(function(e){return s._reject(e),H(e)})})}.bind(null,this,r,i,o,n);return o?o._promise(r,c,`lock`):R.trans?at(R.transless,function(){return a._whenReady(c)}):this._whenReady(c)},$.prototype.table=function(e){if(l(this._allTables,e))return this._allTables[e];throw new N.InvalidTable(`Table ${e} does not exist`)};var Q=$;function $(e,n){var r,i,a,o,s,c=this,l=(this._middlewares={},this.verno=0,$.dependencies),l=(this._options=n=t({addons:$.addons,autoOpen:!0,indexedDB:l.indexedDB,IDBKeyRange:l.IDBKeyRange,cache:`cloned`,maxConnections:1e3},n),this._deps={indexedDB:n.indexedDB,IDBKeyRange:n.IDBKeyRange},n.addons),u=(this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this,{dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:P,dbReadyPromise:null,cancelOpen:P,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:n.autoOpen}),d=(u.dbReadyPromise=new z(function(e){u.dbReadyResolve=e}),u.openCanceller=new z(function(e,t){u.cancelOpen=t}),this._state=u,this.name=e,this.on=wt(this,`populate`,`blocked`,`versionchange`,`close`,{ready:[ye,P]}),this.once=function(e,t){var n=function(){var r=[...arguments];c.on(e).unsubscribe(n),t.apply(c,r)};return c.on(e,n)},this.on.ready.subscribe=_(this.on.ready.subscribe,function(e){return function(t,n){$.vip(function(){var r,i=c._state;i.openComplete?(i.dbOpenError||z.resolve().then(t),n&&e(t)):i.onReadyBeingFired?(i.onReadyBeingFired.push(t),n&&e(t)):(e(t),r=c,n||e(function e(){r.on.ready.unsubscribe(t),r.on.ready.unsubscribe(e)}))})}}),this.Collection=(r=this,Tt(Nt.prototype,function(e,t){this.db=r;var n=mt,i=null;if(t)try{n=t()}catch(e){i=e}var t=e._ctx,e=t.table,a=e.hook.reading.fire;this._ctx={table:e,index:t.index,isPrimKey:!t.index||e.schema.primKey.keyPath&&t.index===e.schema.primKey.name,range:n,keysOnly:!1,dir:`next`,unique:``,algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:i,or:t.or,valueMapper:a===pe?null:a}})),this.Table=(i=this,Tt(Ct.prototype,function(e,t,n){this.db=i,this._tx=n,this.name=e,this.schema=t,this.hook=i._allTables[e]?i._allTables[e].hook:wt(null,{creating:[he,P],reading:[me,pe],updating:[_e,P],deleting:[ge,P]})})),this.Transaction=(a=this,Tt(Kt.prototype,function(e,t,n,r,i){var o=this;e!==`readonly`&&t.forEach(function(e){e=(e=n[e])?.yProps,e&&(t=t.concat(e.map(function(e){return e.updatesTable})))}),this.db=a,this.mode=e,this.storeNames=t,this.schema=n,this.chromeTransactionDurability=r,this.idbtrans=null,this.on=wt(this,`complete`,`error`,`abort`),this.parent=i||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new z(function(e,t){o._resolve=e,o._reject=t}),this._completion.then(function(){o.active=!1,o.on.complete.fire()},function(e){var t=o.active;return o.active=!1,o.on.error.fire(e),o.parent?o.parent._reject(e):t&&o.idbtrans&&o.idbtrans.abort(),H(e)})})),this.Version=(o=this,Tt(_n.prototype,function(e){this.db=o,this._cfg={version:e,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})),this.WhereClause=(s=this,Tt(Vt.prototype,function(e,t,n){if(this.db=s,this._ctx={table:e,index:t===`:id`?null:t,or:n},this._cmp=this._ascending=W,this._descending=function(e,t){return W(t,e)},this._max=function(e,t){return 0<W(e,t)?e:t},this._min=function(e,t){return W(e,t)<0?e:t},this._IDBKeyRange=s._deps.IDBKeyRange,!this._IDBKeyRange)throw new N.MissingAPI})),this.on(`versionchange`,function(e){0<e.newVersion?console.warn(`Another connection wants to upgrade database '${c.name}'. Closing db now to resume the upgrade.`):console.warn(`Another connection wants to delete database '${c.name}'. Closing db now to resume the delete request.`),c.close({disableAutoOpen:!1})}),this.on(`blocked`,function(e){!e.newVersion||e.newVersion<e.oldVersion?console.warn(`Dexie.delete('${c.name}') was blocked`):console.warn(`Upgrade '${c.name}' blocked by other connection holding version ${e.oldVersion/10}`)}),this._maxKey=Xt(n.IDBKeyRange),this._createTransaction=function(e,t,n,r){return new c.Transaction(e,t,n,c._options.chromeTransactionDurability,r)},this._fireOnBlocked=function(e){c.on(`blocked`).fire(e),yn.toArray().filter(function(e){return e.name===c.name&&e!==c&&!e._state.vcFired}).map(function(t){return t.on(`versionchange`).fire(e)})},this.use(Kn),this.use(nr),this.use(Yn),this.use(Vn),this.use(Wn),new Proxy(this,{get:function(e,t,n){var r;return t===`_vip`||(t===`table`?function(e){return rr(c.table(e),d)}:(r=Reflect.get(e,t,n))instanceof Ct?rr(r,d):t===`tables`?r.map(function(e){return rr(e,d)}):t===`_createTransaction`?function(){return rr(r.apply(this,arguments),d)}:r)}}));this.vip=d,l.forEach(function(e){return e(c)})}var ir,we=typeof Symbol<`u`&&`observable`in Symbol?Symbol.observable:`@@observable`,ar=(or.prototype.subscribe=function(e,t,n){return this._subscribe(e&&typeof e!=`function`?e:{next:e,error:t,complete:n})},or.prototype[we]=function(){return this},or);function or(e){this._subscribe=e}try{ir={indexedDB:r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB,IDBKeyRange:r.IDBKeyRange||r.webkitIDBKeyRange}}catch{ir={indexedDB:null,IDBKeyRange:null}}function sr(e){var t,n=!1,r=new ar(function(r){var i=ae(e),a,o=!1,s={},c={},l={get closed(){return o},unsubscribe:function(){o||(o=!0,a&&a.abort(),u&&Gt.storagemutated.unsubscribe(p))}},u=(r.start&&r.start(l),!1),d=function(){return st(m)};function f(){return jn(c,s)}var p=function(e){An(s,e),f()&&d()},m=function(){var l,m,h;!o&&ir.indexedDB&&(s={},l={},a&&a.abort(),a=new AbortController,h=(t=>{var n=Ue();try{i&&$e();var r=Qe(e,t);return r=i?r.finally(et):r}finally{n&&We()}})(m={subscr:l,signal:a.signal,requery:d,querier:e,trans:null}),u||=(Gt.storagemutated.subscribe(p),!0),Promise.resolve(h).then(function(e){n=!0,t=e,o||m.signal.aborted||(f()||(c=l,f())?d():(s={},st(function(){return!o&&r.next&&r.next(e)})))},function(e){n=!1,[`DatabaseClosedError`,`AbortError`].includes(e?.name)||o||st(function(){o||r.error&&r.error(e)})}))};return setTimeout(d,0),l});return r.hasValue=function(){return n},r.getValue=function(){return t},r}var cr=Q;function lr(e){var t=dr;try{dr=!0,Gt.storagemutated.fire(e),In(e,!0)}finally{dr=t}}u(cr,t(t({},w),{delete:function(e){return new cr(e,{addons:[]}).delete()},exists:function(e){return new cr(e,{addons:[]}).open().then(function(e){return e.close(),!0}).catch(`NoSuchDatabaseError`,function(){return!1})},getDatabaseNames:function(e){try{return t=cr.dependencies,n=t.indexedDB,t=t.IDBKeyRange,(xn(n)?Promise.resolve(n.databases()).then(function(e){return e.map(function(e){return e.name}).filter(function(e){return e!==ut})}):bn(n,t).toCollection().primaryKeys()).then(e)}catch{return H(new N.MissingAPI)}var t,n},defineClass:function(){return function(e){o(this,e)}},ignoreTransaction:function(e){return R.trans?at(R.transless||L,e):e()},vip:Sn,async:function(e){return function(){try{var t=zn(e.apply(this,arguments));return t&&typeof t.then==`function`?t:z.resolve(t)}catch(e){return H(e)}}},spawn:function(e,t,n){try{var r=zn(e.apply(n,t||[]));return r&&typeof r.then==`function`?r:z.resolve(r)}catch(e){return H(e)}},currentTransaction:{get:function(){return R.trans||null}},waitFor:function(e,t){return e=z.resolve(typeof e==`function`?cr.ignoreTransaction(e):e).timeout(t||6e4),R.trans?R.trans.waitFor(e):e},Promise:z,debug:{get:function(){return I},set:function(e){be(e)}},derive:p,extend:o,props:u,override:_,Events:wt,on:Gt,liveQuery:sr,extendObservabilitySet:An,getByKeyPath:b,setByKeyPath:x,delByKeyPath:function(e,t){typeof t==`string`?x(e,t,void 0):`length`in t&&[].map.call(t,function(t){x(e,t,void 0)})},shallowClone:S,deepClone:ne,getObjectDiff:Hn,cmp:W,asap:y,minKey:-1/0,addons:[],connections:{get:yn.toArray},errnames:ue,dependencies:ir,cache:Mn,semVer:`4.4.3`,version:`4.4.3`.split(`.`).map(function(e){return parseInt(e)}).reduce(function(e,t,n){return e+t/10**(2*n)})})),cr.maxKey=Xt(cr.dependencies.IDBKeyRange),typeof dispatchEvent<`u`&&typeof addEventListener<`u`&&(Gt(Ut,function(e){dr||=(e=new CustomEvent(Wt,{detail:e}),dr=!0,dispatchEvent(e),!1)}),addEventListener(Wt,function(e){e=e.detail,dr||lr(e)}));var ur,dr=!1,fr=function(){};return typeof BroadcastChannel<`u`&&((fr=function(){(ur=new BroadcastChannel(Wt)).onmessage=function(e){return e.data&&lr(e.data)}})(),typeof ur.unref==`function`&&ur.unref(),Gt(Ut,function(e){dr||ur.postMessage(e)})),typeof addEventListener<`u`&&(addEventListener(`pagehide`,function(e){if(!Q.disableBfCache&&e.persisted){I&&console.debug(`Dexie: handling persisted pagehide`),ur?.close();for(var t=0,n=yn.toArray();t<n.length;t++)n[t].close({disableAutoOpen:!1})}}),addEventListener(`pageshow`,function(e){!Q.disableBfCache&&e.persisted&&(I&&console.debug(`Dexie: handling persisted pageshow`),fr(),lr({all:new Z(-1/0,[[]])}))})),z.rejectionMapper=function(e,t){return!e||e instanceof oe||e instanceof TypeError||e instanceof SyntaxError||!e.name||!fe[e.name]?e:(t=new fe[e.name](t||e.message,e),`stack`in e&&f(t,`stack`,{get:function(){return this.inner.stack}}),t)},be(I),t(Q,Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:1e3,Dexie:Q,Entity:gt,PropModification:bt,RangeSet:Z,add:function(e){return new bt({add:e})},cmp:W,default:Q,liveQuery:sr,mergeRanges:Tn,rangesOverlap:En,remove:function(e){return new bt({remove:e})},replacePrefix:function(e,t){return new bt({replacePrefix:[e,t]})}}),{default:Q}),Q})}))(),1),p=Symbol.for(`Dexie`),m=globalThis[p]||(globalThis[p]=f.default);if(f.default.semVer!==m.semVer)throw Error(`Two different versions of Dexie loaded in the same app: ${f.default.semVer} and ${m.semVer}`);var{liveQuery:h,mergeRanges:g,rangesOverlap:_,RangeSet:v,cmp:y,Entity:b,PropModification:x,replacePrefix:S,add:C,remove:ee,DexieYProvider:w}=m,T=new m(`MEAEFDatabase`);T.version(1).stores({hiem:`++id, hiemId, periodoId, semanaId, fechaCreacion, completada`,progreso:`++id, periodoId, semanaId, sesion, completada, fechaCompletada`,insignias:`++id, insigniaId, fechaObtenida`,configuracion:`clave, valor`});async function te(e,t){let n=await T.hiem.where(`hiemId`).equals(e).first();n?await T.hiem.update(n.id,{...t,fechaModificacion:new Date}):await T.hiem.add({hiemId:e,...t,fechaCreacion:new Date})}async function ne(e){return await T.hiem.where(`hiemId`).equals(e).first()}async function re(e,t,n){await T.progreso.where(`[periodoId+semanaId+sesion]`).equals([e,t,n]).first()||await T.progreso.add({periodoId:e,semanaId:t,sesion:n,completada:!0,fechaCompletada:new Date})}async function E(){return await T.progreso.toArray()}async function D(e){return await T.insignias.where(`insigniaId`).equals(e).first()?!1:(await T.insignias.add({insigniaId:e,fechaObtenida:new Date}),!0)}async function ie(){return await T.insignias.toArray()}async function O(){return await T.hiem.where(`completada`).equals(1).count()}async function k(e){let t=await E(),n=await ie(),r=new Set(n.map(e=>e.insigniaId)),i=l.length*10*2,a=t.length,o=Math.round(a/i*100);e.innerHTML=`
    <div class="container page-enter">
      <!-- Hero / Header -->
      <div class="flex items-center justify-between mb-4 pb-3" style="border-bottom:1px solid var(--clr-border)">
        <div>
          <div class="hero-badge" style="margin-bottom:var(--sp-2)">⚡ Guardianes del Sistema</div>
          <h1 style="color:var(--clr-text); font-size:clamp(2rem, 4vw, 2.8rem); line-height:1.2;">Física 11°</h1>
          <p class="text-sm" style="color:var(--clr-text-muted);margin-top:0.25rem;">Modelo Energético-Ambiental MEAEF</p>
        </div>
        <div style="font-size:4rem; animation: float 4s ease-in-out infinite;">🌿</div>
      </div>

      <div class="desktop-dashboard">
        <!-- Left Sidebar (Stats & Badges) -->
        <div class="dashboard-sidebar">
          <!-- Progress Overview -->
          <div class="card card-glow mb-3">
            <div class="flex items-center justify-between mb-2">
              <div>
                <div class="section-label">Tu progreso</div>
                <h3 style="color:var(--clr-accent)">${o}% completado</h3>
              </div>
              <div style="font-size:2rem">📊</div>
            </div>
            <div style="height:8px;background:var(--clr-surface2);border-radius:var(--r-full);overflow:hidden">
              <div style="height:100%;width:${o}%;background:linear-gradient(90deg,var(--clr-accent),#6ee7b7);border-radius:var(--r-full);transition:width 1s ease"></div>
            </div>
            <div class="flex justify-between mt-1">
              <span class="text-xs text-muted">${a} sesiones</span>
              <span class="text-xs text-muted">${i} total</span>
            </div>
          </div>

          <!-- Quick Stats -->
          <div class="grid-3 mb-3">
            <div class="progress-stat">
              <div class="progress-stat-num">${l.length}</div>
              <div class="progress-stat-label">Periodos</div>
            </div>
            <div class="progress-stat">
              <div class="progress-stat-num">40</div>
              <div class="progress-stat-label">Semanas</div>
            </div>
            <div class="progress-stat">
              <div class="progress-stat-num">${r.size}</div>
              <div class="progress-stat-label">Insignias</div>
            </div>
          </div>

          <!-- Badges Preview -->
          <div class="section-label mb-2">Tus Insignias</div>
          <div class="badge-grid mb-3">
            ${d.slice(0,6).map(e=>`
              <div class="badge-item ${r.has(e.id)?`unlocked`:`locked`}"
                title="${e.descripcion}">
                <span class="badge-icon">${e.icono}</span>
                <span class="badge-name">${e.nombre}</span>
              </div>
            `).join(``)}
          </div>
        </div>

        <!-- Right Main (Periods & Sims) -->
        <div class="dashboard-main">
          <!-- Periods Grid -->
          <div class="section-label mb-2">Los 4 Periodos</div>
          <div class="periodos-grid mb-4">
            ${l.map(e=>{let n=t.filter(t=>t.periodoId===e.id).length,r=Math.round(n/20*100);return`
              <div class="periodo-card card-interactive"
                data-pid="${e.id}"
                role="button"
                tabindex="0"
                aria-label="Ir al ${e.titulo}">
                <div class="periodo-image-wrap" style="background:${e.gradient}">
                  <img src="${e.imagen}" alt="${e.titulo}" class="periodo-img" loading="lazy" />
                  <div class="periodo-image-overlay">
                    <span class="periodo-emoji">${e.emoji}</span>
                  </div>
                </div>
                <div class="periodo-content">
                  <div class="periodo-title">${e.titulo}</div>
                  <div class="periodo-sub" style="color:${e.color}">${e.subtitulo}</div>
                  <div class="periodo-desc">${e.descripcion}</div>
                  <div class="periodo-progress-bar">
                    <div class="periodo-progress-fill" style="width:${r}%;background:${e.color}"></div>
                  </div>
                  <div style="display:flex;justify-content:space-between;margin-top:8px">
                    <span style="font-size:1rem;color:var(--clr-text-muted)">${n}/20 sesiones</span>
                    <span style="font-size:1rem;color:${e.color};font-weight:700">${r}%</span>
                  </div>
                </div>
              </div>`}).join(``)}
          </div>

          <!-- PhET Sims Quick Access -->
          <div class="section-label mb-2">Simuladores PhET Destacados</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:var(--sp-2);margin-bottom:var(--sp-4)">
            ${l.map(e=>e.phet.map(t=>`
              <div class="semana-item card-interactive" 
                data-url="${t.url}"
                role="button" tabindex="0"
                aria-label="Abrir simulador ${t.nombre}">
                <div class="semana-num" style="background:${e.colorDark}30;color:${e.color}">
                  ${t.emoji}
                </div>
                <div class="semana-info">
                  <div class="semana-name">${t.nombre}</div>
                  <div class="semana-sessions">${e.titulo}</div>
                </div>
                <span class="semana-check">↗</span>
              </div>
            `).join(``)).join(``)}
          </div>
        </div>
      </div>
    </div>
  `,e.querySelectorAll(`.periodo-card`).forEach(e=>{let t=e.dataset.pid,n=()=>N(`periodo`,{id:t});e.addEventListener(`click`,n),e.addEventListener(`keydown`,e=>e.key===`Enter`&&n())}),e.querySelectorAll(`[data-url]`).forEach(e=>{e.addEventListener(`click`,()=>N(`lab`,{url:e.dataset.url}))})}async function A(e,t){let n=parseInt(t?.id)||null;if(!n){let t=await E();e.innerHTML=`
      <div class="container page-enter">
        <div class="flex items-center gap-2 mt-2 mb-3">
          <h2>Los 4 Periodos</h2>
        </div>
        <div class="periodos-grid mb-4">
          ${l.map(e=>{let n=t.filter(t=>t.periodoId===e.id).length,r=Math.round(n/20*100);return`
            <div class="periodo-card card-interactive"
              data-pid="${e.id}"
              role="button" tabindex="0">
              <div class="periodo-image-wrap" style="background:${e.gradient}">
                <img src="${e.imagen}" alt="${e.titulo}" class="periodo-img" loading="lazy" />
                <div class="periodo-image-overlay">
                  <span class="periodo-emoji">${e.emoji}</span>
                </div>
              </div>
              <div class="periodo-content">
                <div class="periodo-title">${e.titulo}</div>
                <div class="periodo-sub" style="color:${e.color}">${e.subtitulo}</div>
                <div class="periodo-desc">${e.descripcion}</div>
                <div style="margin-top:var(--sp-2);font-size:1rem;color:var(--clr-text-muted)">
                  🧪 <strong>Simuladores:</strong> ${e.phet.map(e=>e.nombre).join(` · `)}
                </div>
                <div class="periodo-progress-bar">
                  <div class="periodo-progress-fill" style="width:${r}%;background:${e.color}"></div>
                </div>
              </div>
            </div>`}).join(``)}
        </div>
      </div>
    `,e.querySelectorAll(`.periodo-card`).forEach(e=>{let t=e.dataset.pid;e.addEventListener(`click`,()=>N(`periodo`,{id:t}))});return}let r=l.find(e=>e.id===n);if(!r){e.innerHTML=`<div class="container"><p>Periodo no encontrado</p></div>`;return}let i=await E();e.innerHTML=`
    <div class="container page-enter">
      <!-- Header / Panoramic Banner -->
      <div style="padding:var(--sp-2) 0 var(--sp-3)">
        <button class="btn btn-ghost mb-2" style="width:auto;padding:0.5rem 1rem" id="back-btn">
          ← Periodos
        </button>
        <div class="desktop-hero-banner periodo-card" style="cursor:default;margin-bottom:0">
          <div class="periodo-image-wrap" style="background:${r.gradient}">
            <img src="${r.imagen}" alt="${r.titulo}" class="periodo-img" />
            <div class="periodo-image-overlay" style="padding:var(--sp-4) var(--sp-3)">
              <span class="periodo-emoji" style="font-size:4rem">${r.emoji}</span>
            </div>
          </div>
          <div class="periodo-content">
            <div class="periodo-title" style="font-size:2rem">${r.titulo}</div>
            <div class="periodo-sub" style="color:${r.color}">${r.subtitulo}</div>
            <div class="periodo-desc" style="font-size:1.1rem">${r.descripcion}</div>
          </div>
        </div>
      </div>

      <div class="desktop-split">
        <!-- Left Column: Context & Simulators -->
        <div>
          <!-- Context CSC -->
          <div class="card mb-3" style="border-color:rgba(255,255,255,0.15);background:var(--clr-surface2)">
            <div class="section-label mb-1">Contexto socio-científico</div>
            <p class="text-sm" style="color:var(--clr-text)">🌍 ${r.contextoCSC}</p>
          </div>

          <!-- PhET Simulators -->
          <div class="section-label mb-2">Simuladores del periodo</div>
          <div style="display:flex;flex-direction:column;gap:var(--sp-1);margin-bottom:var(--sp-3)">
            ${r.phet.map((e,t)=>`
              <div class="semana-item card-interactive" data-url="${e.url}" role="button" tabindex="0">
                <div class="semana-num" style="background:${r.colorDark}40;color:${r.color};font-size:1.3rem">
                  ${e.emoji}
                </div>
                <div class="semana-info">
                  <div class="semana-name">${e.nombre}</div>
                  <div class="semana-sessions">Simulador PhET</div>
                </div>
                <span style="color:${r.color}">▶</span>
              </div>
            `).join(``)}
          </div>
        </div>

        <!-- Right Column: Weekly List -->
        <div>
          <div class="section-label mb-2">Semanas del periodo</div>
          <div style="display:flex;flex-direction:column;gap:var(--sp-1);margin-bottom:var(--sp-5)">
            ${r.semanas.map((e,t)=>{let a=t+1,o=i.some(e=>e.periodoId===n&&e.semanaId===a&&e.sesion===`A`),s=i.some(e=>e.periodoId===n&&e.semanaId===a&&e.sesion===`B`),c=o&&s;return`
              <div class="semana-item card-interactive"
                data-pid="${n}" data-sid="${a}"
                role="button" tabindex="0"
                aria-label="Semana ${a}: ${e.titulo}">
                <div class="semana-num" style="background:${c?r.color+`30`:`var(--clr-surface2)`};color:${c?r.color:`var(--clr-text-dim)`}">
                  ${a}
                </div>
                <div class="semana-info">
                  <div class="semana-name">${e.titulo}</div>
                  <div class="semana-sessions">
                    ${o?`✅`:`⬜`} Sesión A (Teoría)
                    &nbsp;·&nbsp;
                    ${s?`✅`:`⬜`} Sesión B (Lab)
                  </div>
                </div>
                <span class="semana-check" style="color:${c?r.color:`var(--clr-text-dim)`}">
                  ${c?`✨`:`→`}
                </span>
              </div>`}).join(``)}
          </div>
        </div>
      </div>
    </div>
  `,document.getElementById(`back-btn`)?.addEventListener(`click`,()=>N(`periodo`)),e.querySelectorAll(`[data-url]`).forEach(e=>{e.addEventListener(`click`,()=>N(`lab`,{url:e.dataset.url}))}),e.querySelectorAll(`[data-sid]`).forEach(e=>{e.addEventListener(`click`,()=>N(`semana`,{pid:e.dataset.pid,sid:e.dataset.sid}))})}var ae=null;function j(e){ae=e}function M(e,t=`#34d399`){let n=ae||document.getElementById(`toast-container`);if(!n)return;let r=document.createElement(`div`);r.className=`toast`,r.innerHTML=`<span style="color:${t}">●</span> ${e}`,n.appendChild(r),setTimeout(()=>r.remove(),3200)}function oe(e){return e.replace(/\*\*\*(.+?)\*\*\*/g,`<strong><em>$1</em></strong>`).replace(/\*\*(.+?)\*\*/g,`<strong>$1</strong>`).replace(/\*(.+?)\*/g,`<em>$1</em>`).replace(/`(.+?)`/g,`<code style="background:var(--clr-surface2);padding:0.1em 0.4em;border-radius:4px;font-size:0.85em;color:var(--clr-accent)">$1</code>`).replace(/^\$\$(.+?)\$\$/gm,`<div class="equation-block">$1</div>`).replace(/\$(.+?)\$/g,`<span style="font-family:serif;font-style:italic;color:var(--clr-accent)">$1</span>`).replace(/^## (.+)$/gm,`<h3 style="color:var(--clr-text);margin:1rem 0 0.5rem">$1</h3>`).replace(/^### (.+)$/gm,`<h4 style="color:var(--clr-text);margin:0.75rem 0 0.4rem">$1</h4>`).replace(/^\| (.+) \|$/gm,e=>`<tr>${e.slice(1,-1).split(`|`).map(e=>e.trim()).map(e=>`<td style="padding:0.4rem 0.6rem;border:1px solid var(--clr-border)">${e}</td>`).join(``)}</tr>`).replace(/(<tr>.*<\/tr>\s*)+/g,e=>`<table style="width:100%;border-collapse:collapse;margin:0.75rem 0;font-size:0.82rem">${e}</table>`).replace(/^- (.+)$/gm,`<li style="margin-bottom:0.3rem;padding-left:0.5rem">$1</li>`).replace(/(<li.*<\/li>\s*)+/g,e=>`<ul style="margin:0.5rem 0 0.75rem 1rem;color:var(--clr-text-muted)">${e}</ul>`).replace(/^(\d+)\. (.+)$/gm,`<li style="margin-bottom:0.3rem">$2</li>`).replace(/\n\n/g,`</p><p style="margin-bottom:0.75rem;color:var(--clr-text-muted)">`).replace(/^(?!<[a-z])(.+)$/gm,(e,t)=>t?`<p style="margin-bottom:0.75rem;color:var(--clr-text-muted)">${t}</p>`:``)}async function se(e,t){let n=parseInt(t?.pid),r=parseInt(t?.sid);if(!n||!r){N(`periodo`);return}let i=l.find(e=>e.id===n);if(!i){N(`periodo`);return}let a=i.semanas[r-1];if(!a){N(`periodo`,{id:n});return}let o=`A`,s=await E(),c=s.some(e=>e.periodoId===n&&e.semanaId===r&&e.sesion===`A`),u=s.some(e=>e.periodoId===n&&e.semanaId===r&&e.sesion===`B`);function d(){let t=i.phet[a.sesionB.phetIndex],s=oe(a.sesionA.teoria);e.innerHTML=`
      <div class="container page-enter">
        <!-- Back button & header -->
        <div style="padding:var(--sp-2) 0">
          <button class="btn btn-ghost mb-2" style="width:auto;padding:0.5rem 1rem" id="back-btn">
            ← ${i.titulo}
          </button>

          <div style="display:flex;align-items:center;gap:var(--sp-1);margin-bottom:var(--sp-1)">
            <span style="background:${i.gradient};-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-family:var(--ff-display);font-size:0.8rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em">
              Semana ${r}
            </span>
          </div>
          <h2 style="margin-bottom:0.25rem">${a.titulo}</h2>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
            <span class="chip">${i.emoji} ${i.titulo}</span>
            <span class="chip">📅 Semana ${r}</span>
          </div>
        </div>

        <!-- Session Tabs -->
        <div class="session-tabs">
          <button class="session-tab ${o===`A`?`active`:``}" id="tab-a" role="tab" aria-selected="${o===`A`}">
            <span class="session-tab-icon">📖</span>
            <span class="session-tab-label" style="color:${c?`var(--clr-accent)`:`inherit`}">
              ${c?`✅ `:``}Sesión A
            </span>
            <span style="font-size:0.7rem;color:var(--clr-text-dim)">Teoría + CSC</span>
          </button>
          <button class="session-tab ${o===`B`?`active`:``}" id="tab-b" role="tab" aria-selected="${o===`B`}">
            <span class="session-tab-icon">🔬</span>
            <span class="session-tab-label" style="color:${u?`var(--clr-accent)`:`inherit`}">
              ${u?`✅ `:``}Sesión B
            </span>
            <span style="font-size:0.7rem;color:var(--clr-text-dim)">Lab + HIEM</span>
          </button>
        </div>

        <!-- Session A Content -->
        ${o===`A`?`
        <div id="content-area">
          <div class="card mb-3">
            <div class="section-label mb-2">📖 ${a.sesionA.titulo}</div>
            <div class="content-body">${s}</div>
          </div>

          <!-- Discussion Questions -->
          <div class="section-label mb-2">💬 Preguntas orientadoras</div>
          <div style="margin-bottom:var(--sp-3)">
            ${a.sesionA.preguntas.map((e,t)=>`
              <div class="pregunta-item">
                <span class="pregunta-num">${t+1}.</span>
                <span class="pregunta-text">${e}</span>
              </div>
            `).join(``)}
          </div>

          <button class="btn btn-primary mb-3 ${c?`btn-secondary`:``}" id="complete-a">
            ${c?`✅ Sesión completada`:`✔ Marcar Sesión A como completada`}
          </button>
        </div>
        `:`
        <!-- Session B Content -->
        <div id="content-area">
          <!-- PhET Simulator -->
          <div class="section-label mb-2">🔬 Simulador PhET</div>
          <div class="phet-container mb-3">
            <div class="phet-header">
              <span style="font-size:1.2rem">${t.emoji}</span>
              <div>
                <div style="font-family:var(--ff-display);font-size:0.85rem;font-weight:600;color:var(--clr-text)">${t.nombre}</div>
                <div style="font-size:0.7rem;color:var(--clr-text-muted)">Objetivo: ${a.sesionB.objetivo}</div>
              </div>
            </div>
            <iframe
              class="phet-frame"
              src="${t.url}"
              allowfullscreen
              title="Simulador PhET: ${t.nombre}"
              loading="lazy">
            </iframe>
          </div>

          <!-- HIEM Button -->
          <div class="card mb-3" style="border-color:var(--clr-border-strong)">
            <div class="section-label mb-1">📝 Ficha HIEM</div>
            <p class="text-sm mb-2">Completa la Hoja de Indagación de Estructura Mínima para esta sesión.</p>
            <div style="display:flex;gap:0.5rem">
              <button class="btn btn-ghost" id="open-hiem" style="flex:1">
                📝 Abrir Ficha HIEM
              </button>
            </div>
          </div>

          <button class="btn btn-primary mb-3 ${u?`btn-secondary`:``}" id="complete-b">
            ${u?`✅ Sesión completada`:`✔ Marcar Sesión B como completada`}
          </button>
        </div>
        `}
      </div>
    `,document.getElementById(`tab-a`)?.addEventListener(`click`,()=>{o=`A`,d()}),document.getElementById(`tab-b`)?.addEventListener(`click`,()=>{o=`B`,d()}),document.getElementById(`back-btn`)?.addEventListener(`click`,()=>N(`periodo`,{id:n})),document.getElementById(`complete-a`)?.addEventListener(`click`,async()=>{c||(await re(n,r,`A`),await f(),M(`✅ Sesión A completada`,`#34d399`),N(`periodo`,{id:n}))}),document.getElementById(`complete-b`)?.addEventListener(`click`,async()=>{u||(await re(n,r,`B`),await f(),M(`✅ Sesión B completada`,`#34d399`),N(`periodo`,{id:n}))}),document.getElementById(`open-hiem`)?.addEventListener(`click`,()=>{N(`hiem`,{pid:n,sid:r,hiemId:a.sesionB.hiemId})})}async function f(){let e=await E(),t=await O();t>=1&&await D(`explorador`)&&M(`🔭 ¡Insignia desbloqueada: Explorador/a!`,`#818cf8`),t>=5&&await D(`cientifico`)&&M(`🔬 ¡Insignia desbloqueada: Científico/a!`,`#34d399`),e.filter(e=>e.periodoId===1).length>=20&&await D(`ingeniero`)&&M(`⚙️ ¡Insignia desbloqueada: Ingeniero/a!`,`#0ea5e9`),e.filter(e=>e.periodoId===2).length>=20&&await D(`termodinamico`)&&M(`🌡️ ¡Insignia: Termodinámico/a!`,`#f97316`),e.filter(e=>e.periodoId===3).length>=20&&await D(`electromagnetico`)&&M(`⚡ ¡Insignia: Electromagnético/a!`,`#a855f7`),e.length>=80&&await D(`guardian`)&&M(`🌱 ¡GUARDIÁN/A DEL SISTEMA!`,`#eab308`)}d()}async function ce(e,t){let n=parseInt(t?.pid),r=parseInt(t?.sid),i=t?.hiemId;if(!n||!r||!i){N(`home`);return}let a=l.find(e=>e.id===n),o=a?.semanas[r-1];if(!a||!o){N(`home`);return}let s=await ne(i)||{momento1:``,momento2:``,momento3:``,cer_aseveracion:``,cer_evidencia:``,cer_razonamiento:``,completada:!1},c=a.phet[o.sesionB.phetIndex];e.innerHTML=`
    <div class="container page-enter">
      <!-- Header -->
      <div style="padding:var(--sp-2) 0 var(--sp-1)">
        <button class="btn btn-ghost mb-2" style="width:auto;padding:0.5rem 1rem" id="back-btn">
          ← Semana ${r}
        </button>
        <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.25rem">
          <span style="font-size:1.5rem">📝</span>
          <div>
            <h2 style="font-size:1.1rem;margin-bottom:2px">Ficha HIEM</h2>
            <p class="text-xs text-muted">Semana ${r} · ${o.titulo}</p>
          </div>
        </div>
        <div class="chip" style="margin-bottom:var(--sp-2)">🔬 ${c.nombre} · ${o.sesionB.objetivo}</div>
      </div>

      <!-- HIEM Explanation -->
      <div class="card mb-3" style="background:var(--clr-accent-dim);border-color:var(--clr-border-strong)">
        <p class="text-xs" style="color:var(--clr-accent);font-weight:600;line-height:1.6">
          La ficha HIEM guía tu proceso de indagación en 4 momentos. Trabaja con tu equipo Guardianes del Sistema y registra cada etapa.
        </p>
      </div>

      <!-- 4 HIEM Moments -->
      ${u.momentos.map((e,t)=>`
        <div class="hiem-momento mb-2" style="border-top:3px solid ${e.color}">
          <div class="hiem-momento-header">
            <span class="hiem-momento-icon">${e.icono}</span>
            <div>
              <div class="hiem-momento-title" style="color:${e.color}">
                ${t+1}. ${e.nombre}
              </div>
              <div class="hiem-momento-desc">${e.descripcion}</div>
            </div>
          </div>
          ${t<3?`
          <textarea
            class="hiem-textarea"
            id="momento-${t+1}"
            rows="4"
            placeholder="Escribe aquí tus observaciones del ${e.nombre}..."
            aria-label="${e.nombre}"
          >${t===0?s.momento1:t===1?s.momento2:s.momento3}</textarea>
          `:`
          <!-- CER Section -->
          <div class="cer-grid">
            <div class="cer-item" style="border-top:2px solid #818cf8">
              <div class="cer-label" style="color:#818cf8">📌 C — Aseveración (Claim)</div>
              <p class="text-xs text-muted mb-1">¿Cuál es tu conclusión principal?</p>
              <textarea class="hiem-textarea" id="cer-claim" rows="3"
                placeholder="Mi conclusión es que..." aria-label="Aseveración">${s.cer_aseveracion}</textarea>
            </div>
            <div class="cer-item" style="border-top:2px solid #34d399">
              <div class="cer-label" style="color:#34d399">📊 E — Evidencia (Evidence)</div>
              <p class="text-xs text-muted mb-1">¿Qué datos del simulador apoyan tu conclusión?</p>
              <textarea class="hiem-textarea" id="cer-evidence" rows="3"
                placeholder="Los datos muestran que..." aria-label="Evidencia">${s.cer_evidencia}</textarea>
            </div>
            <div class="cer-item" style="border-top:2px solid #fb923c">
              <div class="cer-label" style="color:#fb923c">🧠 R — Razonamiento (Reasoning)</div>
              <p class="text-xs text-muted mb-1">¿Por qué esa evidencia apoya tu conclusión?</p>
              <textarea class="hiem-textarea" id="cer-reasoning" rows="3"
                placeholder="La evidencia apoya mi conclusión porque, según la física..." aria-label="Razonamiento">${s.cer_razonamiento}</textarea>
            </div>
          </div>
          `}
        </div>
      `).join(``)}

      <!-- CER Rubric -->
      <div class="card mb-3" style="background:var(--clr-surface2)">
        <div class="section-label mb-2">📊 Rúbrica CER — ¿Cómo me evalúo?</div>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:0.72rem">
            <tr style="background:var(--clr-surface)">
              <th style="padding:0.4rem;border:1px solid var(--clr-border);text-align:left">Dimensión</th>
              <th style="padding:0.4rem;border:1px solid var(--clr-border);text-align:center;color:#34d399">Logrado</th>
              <th style="padding:0.4rem;border:1px solid var(--clr-border);text-align:center;color:#fb923c">En proceso</th>
            </tr>
            <tr>
              <td style="padding:0.4rem;border:1px solid var(--clr-border);color:var(--clr-text)">Aseveración</td>
              <td style="padding:0.4rem;border:1px solid var(--clr-border);color:var(--clr-text-muted)">Clara, específica y comprobable</td>
              <td style="padding:0.4rem;border:1px solid var(--clr-border);color:var(--clr-text-muted)">Vaga o no comprobable</td>
            </tr>
            <tr style="background:var(--clr-surface)">
              <td style="padding:0.4rem;border:1px solid var(--clr-border);color:var(--clr-text)">Evidencia</td>
              <td style="padding:0.4rem;border:1px solid var(--clr-border);color:var(--clr-text-muted)">Datos concretos del simulador</td>
              <td style="padding:0.4rem;border:1px solid var(--clr-border);color:var(--clr-text-muted)">Generalizaciones sin datos</td>
            </tr>
            <tr>
              <td style="padding:0.4rem;border:1px solid var(--clr-border);color:var(--clr-text)">Razonamiento</td>
              <td style="padding:0.4rem;border:1px solid var(--clr-border);color:var(--clr-text-muted)">Usa conceptos físicos correctamente</td>
              <td style="padding:0.4rem;border:1px solid var(--clr-border);color:var(--clr-text-muted)">Conexión incompleta con la teoría</td>
            </tr>
          </table>
        </div>
      </div>

      <!-- Save Button -->
      <div style="display:flex;flex-direction:column;gap:var(--sp-1);margin-bottom:var(--sp-5)">
        <button class="btn btn-secondary" id="save-draft">
          💾 Guardar borrador
        </button>
        <button class="btn btn-primary" id="save-complete">
          ✅ Guardar y marcar como completada
        </button>
      </div>
    </div>
  `,document.getElementById(`back-btn`)?.addEventListener(`click`,()=>N(`semana`,{pid:n,sid:r}));function d(e){return{hiemId:i,periodoId:n,semanaId:r,momento1:document.getElementById(`momento-1`)?.value||``,momento2:document.getElementById(`momento-2`)?.value||``,momento3:document.getElementById(`momento-3`)?.value||``,cer_aseveracion:document.getElementById(`cer-claim`)?.value||``,cer_evidencia:document.getElementById(`cer-evidence`)?.value||``,cer_razonamiento:document.getElementById(`cer-reasoning`)?.value||``,completada:+!!e}}document.getElementById(`save-draft`)?.addEventListener(`click`,async()=>{await te(i,d(!1)),M(`💾 Borrador guardado`,`#818cf8`)}),document.getElementById(`save-complete`)?.addEventListener(`click`,async()=>{let e=d(!0),t=e.momento1||e.momento2||e.momento3,a=e.cer_aseveracion||e.cer_evidencia||e.cer_razonamiento;if(!t||!a){M(`⚠️ Completa al menos los momentos y el CER`,`#f97316`);return}await te(i,e);let o=await O();o>=1&&await D(`explorador`)&&M(`🔭 ¡Insignia: Explorador/a desbloqueada!`,`#818cf8`),o>=5&&await D(`cientifico`)&&M(`🔬 ¡Insignia: Científico/a desbloqueada!`,`#34d399`),M(`✅ ¡Ficha HIEM guardada!`,`#34d399`),setTimeout(()=>N(`semana`,{pid:n,sid:r}),800)});let f;e.querySelectorAll(`.hiem-textarea`).forEach(e=>{e.addEventListener(`input`,()=>{clearTimeout(f),f=setTimeout(async()=>{await te(i,d(!1))},2e3)})})}async function le(e){let t=await E(),n=await ie(),r=new Set(n.map(e=>e.insigniaId)),i=t.length,a=Math.round(i/80*100);e.innerHTML=`
    <div class="container page-enter">
      <div style="padding:var(--sp-2) 0 var(--sp-3)">
        <h2>📊 Mi Progreso</h2>
        <p class="text-sm text-muted">Bitácora del Científico — Guardianes del Sistema</p>
      </div>

      <div class="desktop-dashboard">
        <!-- Left Sidebar (Overview, Stats, Motivation) -->
        <div class="dashboard-sidebar">
          <!-- Overall Progress -->
          <div class="card card-glow mb-3">
            <div class="flex items-center justify-between mb-2">
              <div>
                <div class="section-label">Progreso general</div>
                <h1 style="color:var(--clr-accent);font-size:2.5rem;line-height:1">${a}%</h1>
              </div>
              <div style="font-size:3rem">🌱</div>
            </div>
            <div style="height:12px;background:var(--clr-surface2);border-radius:var(--r-full);overflow:hidden;margin-bottom:0.5rem">
              <div style="height:100%;width:${a}%;background:linear-gradient(90deg,var(--clr-accent),#6ee7b7);border-radius:var(--r-full);transition:width 1.2s ease"></div>
            </div>
            <p class="text-xs text-muted">${i} de 80 sesiones completadas</p>
          </div>

          <!-- Stats Grid -->
          <div class="grid-2 mb-3">
            <div class="progress-stat">
              <div class="progress-stat-num">${i}</div>
              <div class="progress-stat-label">Sesiones completadas</div>
            </div>
            <div class="progress-stat">
              <div class="progress-stat-num">${r.size}</div>
              <div class="progress-stat-label">Insignias obtenidas</div>
            </div>
            <div class="progress-stat">
              <div class="progress-stat-num">${Math.round(i/2)}</div>
              <div class="progress-stat-label">Semanas cubiertas</div>
            </div>
            <div class="progress-stat">
              <div class="progress-stat-num">${Math.max(0,l.filter(e=>t.filter(t=>t.periodoId===e.id).length>=20).length)}</div>
              <div class="progress-stat-label">Periodos terminados</div>
            </div>
          </div>

          <!-- Motivational message -->
          ${a===0?`
          <div class="card" style="text-align:center;border-color:var(--clr-border-strong)">
            <div style="font-size:2rem;margin-bottom:0.5rem">🚀</div>
            <h3 style="margin-bottom:0.5rem">¡Empieza tu aventura!</h3>
            <p class="text-sm text-muted mb-2">Aún no has completado ninguna sesión. ¡El viaje de los Guardianes del Sistema comienza con el primer paso!</p>
            <button class="btn btn-primary" id="start-btn">Ir al Periodo 1</button>
          </div>
          `:a===100?`
          <div class="card" style="text-align:center;border-color:var(--clr-accent);background:var(--clr-accent-dim)">
            <div style="font-size:3rem;margin-bottom:0.5rem">🌱⚡🎓</div>
            <h3 style="color:var(--clr-accent);margin-bottom:0.5rem">¡Guardián/a del Sistema!</h3>
            <p class="text-sm mb-2">Has completado los 4 periodos. Ahora eres un/a Guardián/a del Sistema oficial. ¡Felicitaciones!</p>
          </div>
          `:`
          <div class="card" style="text-align:center">
            <div style="font-size:2rem;margin-bottom:0.5rem">💪</div>
            <h3 style="margin-bottom:0.5rem">${a<25?`¡Sigue adelante!`:a<50?`¡Vas muy bien!`:a<75?`¡A mitad del camino!`:`¡Casi lo logras!`}</h3>
            <p class="text-sm text-muted">Continúa completando sesiones para desbloquear todas las insignias.</p>
          </div>
          `}
        </div>

        <!-- Right Main (Period breakdown & Badges) -->
        <div class="dashboard-main">
          <!-- Period breakdown -->
          <div class="section-label mb-2">Progreso por periodo</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:var(--sp-2);margin-bottom:var(--sp-4)">
            ${l.map(e=>{let n=t.filter(t=>t.periodoId===e.id).length,r=Math.round(n/20*100);return`
              <div class="card card-interactive" data-pid="${e.id}" style="padding:var(--sp-3)">
                <div class="flex items-center justify-between mb-2">
                  <div class="flex items-center gap-2">
                    <span style="font-size:2rem">${e.emoji}</span>
                    <div>
                      <div style="font-family:var(--ff-display);font-size:1.1rem;font-weight:700;color:var(--clr-text)">${e.titulo}</div>
                      <div class="text-xs text-muted" style="font-size:0.9rem">${n}/20 sesiones</div>
                    </div>
                  </div>
                  <span style="font-family:var(--ff-display);font-weight:800;color:${e.color};font-size:1.5rem">${r}%</span>
                </div>
                <div style="height:8px;background:var(--clr-surface2);border-radius:var(--r-full);overflow:hidden;margin-top:var(--sp-2)">
                  <div style="height:100%;width:${r}%;background:${e.gradient};border-radius:var(--r-full);transition:width 1s ease"></div>
                </div>
              </div>`}).join(``)}
          </div>

          <!-- Badges -->
          <div class="section-label mb-2">🏅 Tus Insignias</div>
          <div class="badge-grid mb-4">
            ${d.map(e=>{let t=r.has(e.id),i=n.find(t=>t.insigniaId===e.id)?.fechaObtenida;return`
              <div class="badge-item ${t?`unlocked`:`locked`}"
                title="${e.descripcion}${i?`
Obtenida: `+new Date(i).toLocaleDateString(`es-CO`):``}">
                <span class="badge-icon" style="filter:${t?`drop-shadow(0 0 8px ${e.color})`:`none`}">${e.icono}</span>
                <span class="badge-name" style="color:${t?e.color:`var(--clr-text-dim)`}">${e.nombre}</span>
                ${t?`<span style="font-size:0.6rem;color:var(--clr-text-dim)">Obtenida</span>`:`<span style="font-size:0.6rem;color:var(--clr-text-dim)">${e.descripcion}</span>`}
              </div>`}).join(``)}
          </div>
        </div>
      </div>
      <div style="height:var(--sp-4)"></div>
    </div>
  `,document.getElementById(`start-btn`)?.addEventListener(`click`,()=>N(`periodo`,{id:1})),e.querySelectorAll(`[data-pid]`).forEach(e=>{e.addEventListener(`click`,()=>N(`periodo`,{id:e.dataset.pid}))})}function ue(e,t){let n=t?.url?decodeURIComponent(t.url):null;if(!n){N(`home`);return}let r=n.split(`/`),i=(r[r.indexOf(`sims`)+2]||`simulador`).replace(/-/g,` `).replace(/\b\w/g,e=>e.toUpperCase());e.innerHTML=`
    <div style="display:flex;flex-direction:column;height:calc(100dvh - var(--nav-h));padding-top:var(--safe-top)">
      <!-- Header -->
      <div style="display:flex;align-items:center;gap:0.75rem;padding:0.75rem var(--sp-2);
        background:var(--clr-surface2);border-bottom:1px solid var(--clr-border);flex-shrink:0">
        <button id="back-btn"
          style="background:var(--clr-surface);border:1px solid var(--clr-border);border-radius:var(--r-sm);
          padding:0.4rem 0.75rem;color:var(--clr-text);font-family:var(--ff-display);font-size:0.8rem;
          font-weight:600;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent"
          aria-label="Volver">
          ← Volver
        </button>
        <div style="flex:1;min-width:0">
          <div style="font-family:var(--ff-display);font-size:0.85rem;font-weight:700;
            color:var(--clr-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
            🔬 ${i}
          </div>
          <div style="font-size:0.68rem;color:var(--clr-text-muted)">Simulador PhET Colorado</div>
        </div>
        <a href="${n}" target="_blank" rel="noopener"
          style="background:var(--clr-accent-dim);border:1px solid var(--clr-border-strong);
          border-radius:var(--r-sm);padding:0.4rem 0.75rem;color:var(--clr-accent);
          font-family:var(--ff-display);font-size:0.78rem;font-weight:700;
          white-space:nowrap;display:flex;align-items:center;gap:4px"
          aria-label="Abrir en pantalla completa">
          ↗ Pantalla completa
        </a>
      </div>

      <!-- PhET iFrame — fills remaining space -->
      <iframe
        src="${n}"
        style="flex:1;width:100%;border:none;display:block"
        allowfullscreen
        allow="fullscreen"
        title="Simulador PhET: ${i}"
        id="phet-frame">
      </iframe>
    </div>
  `,document.getElementById(`back-btn`)?.addEventListener(`click`,()=>history.back())}var de={"":k,home:k,periodo:A,semana:se,hiem:ce,progreso:le,lab:ue};function N(e,t={}){let n=t?`#${e}?${new URLSearchParams(t).toString()}`:`#${e}`;window.location.hash=n}function fe(){let[e,t]=(window.location.hash.slice(1)||``).split(`?`),n={};return t&&new URLSearchParams(t).forEach((e,t)=>{n[t]=e}),{path:e||`home`,params:n}}function P(e){let t=async()=>{try{let{path:t,params:n}=fe(),r=de[t.split(`/`)[0]]||k;e.innerHTML=`
        <div class="container" style="padding:var(--sp-4) 0;text-align:center">
          <div class="skeleton" style="height:120px;margin-bottom:var(--sp-2)"></div>
          <div class="skeleton" style="height:80px"></div>
        </div>
      `,await r(e,n),window.scrollTo(0,0)}catch(t){console.error(`Routing/Render Error:`,t),e.innerHTML=`
        <div class="container" style="padding:var(--sp-4) 0;text-align:center">
          <div style="font-size:3rem;margin-bottom:1rem">⚠️</div>
          <h3 style="color:var(--clr-text)">Error de carga</h3>
          <p class="text-sm text-muted mb-3" style="max-width:400px;margin:0.5rem auto">${t.message}</p>
          <button class="btn btn-primary" onclick="window.location.reload()" style="max-width:200px;margin:0 auto">Reintentar</button>
        </div>
      `}};window.addEventListener(`hashchange`,t),t()}var pe=`modulepreload`,me=function(e,t){return new URL(e,t).href},F={},he=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=me(t,n),t in F)return;F[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:pe,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ge=`true`,_e=`false`,ve=ge===`true`,ye=_e===`true`;function I(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,ve||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await he(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!ye)if(ve)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}var be=()=>{};try{be=I({onNeedRefresh(){M(`🔄 Nueva versión disponible. Recargando...`,`#34d399`),setTimeout(()=>be(!0),2e3)},onOfflineReady(){M(`📶 App lista para usar sin internet`,`#34d399`)}})}catch(e){console.warn(`PWA Service worker not supported or blocked:`,e)}j(document.getElementById(`toast-container`));var xe=document.getElementById(`offline-banner`);window.addEventListener(`online`,()=>xe?.classList.remove(`visible`)),window.addEventListener(`offline`,()=>xe?.classList.add(`visible`));var Se=document.querySelectorAll(`.nav-item`);Se.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.route;window.location.hash=`#${t}`})});function Ce(){let e=window.location.hash.slice(1).split(`?`)[0]||`home`;Se.forEach(t=>{t.classList.toggle(`active`,t.dataset.route===e||e===``&&t.dataset.route===`home`)})}P(document.getElementById(`app`)),window.addEventListener(`hashchange`,Ce),Ce();