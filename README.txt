# STARLIGHT CAR INTERIORS — Web de una sola página

## Contenido
- `index.html`: estructura de la web.
- `css/styles.css`: diseño, colores, animaciones y adaptación a móvil.
- `js/script.js`: menú móvil, animaciones al hacer scroll, visor de la carta y formulario de WhatsApp.
- `assets/carta-techos-estrellados.webp`: carta gráfica original enviada.
- `assets/servicios-tapiceria-jc.webp`: imagen informativa de Tapicería J+C.

## Cómo abrirla
1. Descomprime el ZIP.
2. Abre la carpeta `starlight-web`.
3. Haz doble clic en `index.html`.

No necesita instalar programas ni ejecutar un servidor para probar la página. Las fuentes de Google se cargarán si hay conexión a Internet; si no, se usarán fuentes alternativas del sistema.

## Cómo modificar los precios
Abre `index.html` y busca:
- `DESDE 379€` — Básico.
- `DESDE 549€` — Pro.
- `DESDE 799€` — Ultra.
- `ANTES 899€ / AHORA 649€` — oferta especial.
- La sección `EXTRAS POPULARES` para modificar los suplementos.

Los precios publicados se han mantenido tal como aparecen en la carta que enviaste. La estimación orientativa de 8 horas para el paquete Básico se ha tenido en cuenta para la planificación, pero no se publica la tarifa interna por hora ni un desglose de mano de obra.

## Cómo modificar los teléfonos
En `index.html`, busca los enlaces `tel:` y `wa.me` de Tapicería J+C.
Para cambiar el número al que se envían las solicitudes de presupuesto de STARLIGHT, abre `js/script.js` y modifica la constante `STARLIGHT_WHATSAPP`.

## Funcionamiento del formulario
El formulario prepara un mensaje con los datos introducidos y abre WhatsApp. No almacena los datos en una base de datos ni los envía automáticamente. El cliente revisa el mensaje y decide enviarlo.

## Nota sobre Tapicería J+C
La tapicería aparece en un bloque separado, sin precios, para no mezclar sus consultas con la carta de precios de techos estrellados STARLIGHT.


## Actualización visual
- Fuente de marca Michroma y fuente de títulos Oxanium.
- Animación de entrada y brillo del logotipo.
- Estrellas fugaces y coche con movimiento suave en la portada.
- Barra de progreso de desplazamiento.
- Halo de luz que sigue el cursor en equipos compatibles.
- Tarjetas de precios con inclinación 3D y efectos al pasar el ratón.
- Brillos animados en botones, oferta y elementos de servicio.
- En Tapicería J+C se ha eliminado el teléfono 633 97 12 06 y queda el 622 173 003.


## Última mejora de animación
- El coche permanece en su sitio con una vibración muy suave, mientras giran las ruedas.
- Se han añadido líneas de movimiento y reflejos de luz en la carrocería.
- Hay más estrellas fugaces en la portada.
- Las secciones de precios, consultas y tapicería tienen fondos de estrellas y meteoros animados.
- En la imagen de Tapicería J+C se ha eliminado el primer teléfono y se ha centrado el número que permanece.


## Rediseño espacial continuo
- Fondo unificado de espacio para toda la web, sin cortes visibles entre secciones.
- Capas de estrellas con movimiento suave y nebulosas ligeras en todo el sitio.
- Estrellas fugaces globales con el mismo estilo visual de la primera sección.
- Coche del inicio redibujado con una silueta más limpia, más detalles, mejor iluminación y ruedas girando.


## Ajuste del coche de portada
- Coche redibujado con una forma más cercana a un Seat Toledo Mk2.
- Tamaño ligeramente mayor en la portada.
- Ruedas girando sobre una línea luminosa para reforzar la sensación de movimiento.
- Se han eliminado los elementos añadidos anteriormente que podían interferir visualmente con el coche.


## Silueta del coche según la nueva referencia
- Se ha utilizado la forma lateral de la fotografía aportada: SEAT Toledo Mk2 de cuatro puertas.
- El frontal queda a la izquierda y el maletero a la derecha, como en la referencia.
- Se han ajustado la caída del capó, el arco del techo, las ventanillas, las puertas y la parte trasera.
- Se mantienen las ruedas animadas y la línea de carretera justo debajo de los neumáticos.


## Coche de portada: recorte fiel de la referencia
- Se ha sustituido el dibujo vectorial anterior por el coche real recortado de la fotografía que enviaste.
- La forma, proporciones, puertas, cristales, pilotos y parte trasera proceden directamente de esa imagen.
- Se han separado las zonas interiores de las llantas para animar el giro sin deformar la silueta del vehículo.
- El coche tiene un movimiento muy leve, las llantas giran y la línea de carretera se desplaza bajo las ruedas.
- Se han quitado las estrellas fugaces que cruzaban el espacio entre el coche y el texto, así como el pequeño símbolo de estrella del separador.
- Se mantienen los puntos de estrellas suaves del fondo.


## Rediseño de coche en líneas STARLIGHT (HTML intacto)
- Se ha reemplazado el recorte fotográfico por una ilustración vectorial original del perfil del SEAT Toledo Mk2.
- La forma lateral se ha trazado tomando como guía la fotografía: capó bajo, parabrisas inclinado, techo curvo, dos puertas visibles y maletero trasero.
- El acabado usa líneas de neón azul, violeta y rosa, cristales azul oscuro y detalles luminosos acordes con la identidad STARLIGHT.
- Se han rediseñado las llantas como piezas independientes de cinco radios para que giren sin rotar la carrocería.
- Se ha ajustado la proporción del coche y la posición/tamaño de las ruedas mediante CSS.
- La línea de carretera se desplaza bajo las ruedas para reforzar la sensación de avance.
- Se ha conservado index.html sin modificar.


## Actualización final del vehículo STARLIGHT
- El coche ya no es una fotografía recortada: es una ilustración vectorial de líneas luminosas.
- La silueta se ha trazado siguiendo el perfil lateral del SEAT Toledo Mk2 de la referencia.
- Se ha aplicado el lenguaje visual de la web: azul eléctrico, violeta y rosa, carrocería azul noche, cristales oscuros y reflejos finos.
- El SVG editable queda en assets/seat-toledo-lineart.svg y la versión PNG de alta resolución se utiliza en la web.
- Las llantas de cinco radios tienen sus propios SVG y PNG para poder girar de forma independiente.
- CSS ajusta la proporción, el tamaño, la posición de las ruedas, la flotación leve del coche y la línea móvil bajo los neumáticos.
- index.html se ha conservado byte por byte; no se ha modificado.
- No ha sido necesario modificar JavaScript: los movimientos se resuelven con CSS.


## Proporciones revisadas según plano técnico Seat Toledo (2002)
- Longitud total: 4439 mm.
- Distancia entre ejes: 2513 mm.
- Voladizo delantero: 882 mm.
- Voladizo trasero: 1044 mm.
- Anchura total indicada en el plano: 1742 mm.
- Altura indicada en el plano: 1438 mm.
- Centros de rueda posicionados a 882 mm y 3395 mm desde el extremo delantero.
- Diámetro visual de rueda aproximado: 650 mm, estimado a partir de la vista lateral del plano.
- HTML conservado byte por byte.


## Afinado adicional de la silueta (v9)
- La silueta exterior se ha vuelto a trazar tomando directamente el contorno de la vista lateral del plano enviado.
- Se han conservado las proporciones del Toledo 2002 y se ha afinado el perfil del morro, techo, caída del pilar C, tapa del maletero y paragolpes.
- Se han ajustado las ventanillas, los pilares y el lateral para que el dibujo se aproxime más a la silueta original.
- index.html sigue intacto.


## Corrección fuerte de la silueta (v10)
- La imagen del coche se ha rehecho tomando como base directa la máscara de la vista lateral del plano enviado.
- Se ha eliminado la geometría incoherente del intento anterior.
- La silueta exterior conserva el contorno real del Toledo y se ha estilizado con el lenguaje visual STARLIGHT.
- Se han recoloreado y limpiado las ventanillas, contornos y detalles, manteniendo html intacto.


## v11 · corrección final de silueta
- La silueta ya no usa un polígono duro: ahora se genera desde el contorno del plano suavizado.
- Se han eliminado los dientes/jagged edges del intento anterior.
- Se han refinado ventanillas, faros, retrovisor, lateral y detalles para que el coche tenga sentido visual y encaje con el estilo STARLIGHT.
- index.html sigue sin tocarse.


## v12 · revisión geométrica y reconstrucción del Toledo Mk2
- Se volvió a analizar la vista lateral original completa (sin recortar la parte inferior del vehículo).
- La silueta exterior y la abertura de las ventanillas se trazaron desde los contornos reales del plano, no desde polígonos dibujados a ojo.
- Se corrigió el uso de proporciones de la caja del coche y la colocación de las ruedas.
- Los centros de rueda siguen la batalla y los voladizos del plano: 882 mm desde el frontal y 2513 mm entre ejes.
- Los neumáticos se dibujan detrás de la carrocería; las llantas neón giran por separado y quedan dentro de ellos.
- Se eliminaron los bloques CSS acumulados de versiones anteriores y se dejó un único bloque limpio para el coche.
- index.html se conserva byte por byte.


## v14 · ajuste detallado del perfil del Toledo Mk2
- Se trazó el contorno completo de la vista lateral original, incluyendo el perfil de los pasos de rueda.
- Se suavizaron los contornos para eliminar dientes y asimetrías producidas por el texto de marca de agua.
- Se corrigió el recorte de las ventanillas y se limitaron los pilares al interior del cristal.
- Se centraron las ruedas con la batalla y los voladizos del plano; ambas quedan a la misma altura.
- Se integraron neumáticos, llantas de diez radios, faros, pilotos, retrovisor, puertas y molduras con trazos proporcionados.
- Se sustituyeron las reglas CSS acumuladas por un único bloque coherente.
- index.html se mantiene intacto.


## v15 · simetría y contorno corregidos
- Se reconstruyeron los pasos de rueda con dos arcos circulares iguales y centrados según la batalla del plano.
- Se suavizó el perfil exterior para eliminar irregularidades producidas por la marca de agua de la imagen.
- Se dibujaron por separado las tres ventanillas laterales y se corrigió la posición de los pilares.
- Se ajustaron retrovisor, manillas, faros, piloto trasero, molduras y línea inferior.
- Se generaron llantas de diez radios metálicos con detalles neón y animación independiente.
- Se conserva el index.html original sin cambios.


## v16 · silueta exacta del plano
- Se tomó únicamente la vista lateral original del SEAT Toledo Mk2.
- La nueva silueta sigue el contorno real de la carrocería detectado en el plano del usuario.
- Las ventanillas se obtuvieron del dibujo original y se recolorearon al estilo STARLIGHT.
- La carrocería se coloca por encima de las llantas para que los pasos de rueda recorten correctamente.
- Se limpiaron los estilos previos del coche y se dejó un único bloque CSS coherente.
- index.html no se ha modificado.


## v17 · trazado lateral del SEAT Toledo II (1M2)
- Se sustituyó la extracción automática defectuosa por un trazado vectorial manual sobre la vista lateral del plano.
- Se respetaron las proporciones generales, la línea de techo, el tercer cristal lateral, la caída del maletero y los pasos de rueda.
- Las ruedas se centraron con las cotas de 882 mm de voladizo delantero y 2.513 mm entre ejes.
- Se mantuvo la estética STARLIGHT y la animación de giro de llantas.
- index.html se mantiene intacto; solo se actualizaron los recursos gráficos y CSS.

- Ajuste final de v17: arco trasero centrado respecto al eje posterior y llantas superpuestas correctamente sobre los neumáticos en la web.


## v18 · refinado del Toledo II (1M2)
- Se sustituyó el trazado manual anterior por una extracción del contorno exterior de la vista lateral del plano técnico.
- Se mantuvo la geometría del techo, parabrisas, caída trasera, maletero y pasos de rueda del dibujo de referencia.
- Se ajustó la abertura de las ventanillas a su contorno original y se recolocaron los pilares.
- Se corrigió el recorte de la zona del piloto trasero para evitar una muesca en la carrocería.
- Se redujo el tamaño de las llantas y se centraron sobre los neumáticos según la imagen de referencia.
- Se ajustó la proporción del vehículo a la caja de referencia 331 × 112 para evitar deformaciones.
- Se mantuvo la animación de giro de las ruedas y el desplazamiento de la línea inferior.
- `index.html` permanece intacto; solo se actualizaron los recursos gráficos, el CSS y este README.


## v19 · acabado y comprobación del contorno
- Se conserva el contorno extraído de la vista lateral técnica, sin redibujar a ojo la geometría principal.
- Se añadió una línea oscura bajo el neón para definir mejor el borde real de la carrocería.
- Se suavizaron los labios interiores de los pasos de rueda sin cambiar la posición de los ejes.
- Se ajustó el piloto trasero y se mantuvieron las formas de los faros extraídas del plano.
- Las llantas de ocho radios se han reducido y centrado sobre los neumáticos; giran de forma independiente.
- La relación de aspecto y las posiciones CSS se calculan sobre la misma caja de referencia 331 × 112.
- El fondo espacial y las estrellas fugaces globales siguen activos; solo se ocultan los elementos decorativos que cruzaban la zona inmediata del coche.
- `index.html` permanece intacto.


## v20 · modelo 3D real del SEAT Toledo II (1M2)
- Se ha utilizado el archivo GLB aportado por el usuario como fuente geométrica.
- El coche se renderizó en vista lateral ortográfica, sin perspectiva, con el eje longitudinal horizontal.
- La carrocería, techo, luneta, puertas, molduras, faros, pilotos y retrovisor proceden del modelo 3D.
- Se separaron las dos mallas reales de llanta y neumático para permitir el giro CSS de las ruedas.
- Las ruedas se recortaron en su posición exacta y se dejaron huecos transparentes en la carrocería para evitar duplicados.
- Se aplicó un contorno neón degradado azul-violeta-magenta sin alterar la geometría del vehículo.
- Se ajustó el CSS a las proporciones reales del nuevo render.
- El archivo index.html se ha mantenido intacto.
- Se incluye el GLB original en /source para futuras modificaciones.


## v21 · estilo del logo
- Carrocería rehecha con fondo liso y limpio.
- Antena eliminada.
- Contorno y líneas internas inspiradas en el trazado del logotipo STARLIGHT.
- Ventanillas simplificadas y más limpias.
- Se conserva index.html sin cambios.


## v22 · misma base exacta con ajustes pedidos
- Se recupera la base de silueta del v20 (la que mejor encajaba).
- Se aplica estilo del logo STARLIGHT sin deformar la carrocería.
- Fondo del coche más liso y limpio.
- Antena eliminada.
- index.html sigue sin cambios.


## v23 · implementación de la imagen aprobada
- Se implementa la imagen aprobada por el usuario como gráfico principal del Toledo.
- Se reemplaza el asset del coche por una versión con fondo transparente derivada de la imagen enviada.
- Se eliminan las llantas superpuestas y la línea de carretera previa.
- Se mantiene index.html sin cambios.
