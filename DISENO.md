# Diseño

- **Espacios:** múltiplos de 8, con medios pasos de 4 y 12.
- **Letra:** Onest. Tamaños 13, 16, 20, 25, 31 y 39, y el total hasta 61. A 13 px, peso 500 o más.
- **Bordes:** el contenido arranca a 16 px; dentro de una tarjeta, a 33.
- **Color:** los neutros son azules (`--bg`, `--ink`, `--soft`, `--line`, `--card`). `--pri` es para acciones y `--hot` para avisos.
- **Avisos:** siempre con palabras; el color acompaña.
- **Sombras:** `--s1` para tarjetas y `--s2` para lo que flota, teñidas de azul.
- **Vidrio:** solo la barra (16 px) y las ventanas (32) desenfocan. Nada desenfoca sobre el agua, porque obliga a recalcularlo en cada cuadro. Si el celular va lento, la clase `liviano` lo saca.
- **Rendimiento:** animar solo `transform` y `opacity`; los cambios de luz se hacen cruzando dos capas.
- **Luz:** `--luz` cambia con el estado del mes y `--luz2` con la categoría que más pesa.
- **Íconos:** Lucide.
- **Navegación:** cuatro secciones y el + en el centro de la barra; Ajustes se abre con el engranaje. Nada flota sobre los montos. La barra se achica al bajar; deslizar cambia de sección; el + apretado abre el menú; el botón Atrás del celular cierra o vuelve.
- **Límite por categoría:** se pone a mano y avisa al 80% y al pasarlo. Sin límite, avisa al tercio y a la mitad del presupuesto. Nunca se compara con meses anteriores.
- **Límite pasado:** naranja hasta 10% de más, rojo hasta 40% y bordó después, siempre con el porcentaje escrito.
- **Textos:** voseo, datos concretos, botones de una línea.

Al subir un cambio hay que aumentar la versión en `index.html`, `version.json` y `sw.js`.
- **Meses que vienen:** Inicio muestra el próximo y, si ya hay compras que caen más adelante, también esos.
- **Lo que no se guardó:** si la app se cierra a mitad de carga, se retoma ese mismo día. Todo cambio y todo borrado se puede deshacer.
- **Fijos:** cuando un dato no los cuenta, se dice.
- **Fijos reconocidos:** salen solos de los resúmenes y capturas (servicios conocidos, o mismo comercio y monto en dos meses). Si el último resumen ya no trae uno, se deja de sumar. Siempre se puede decir que no es un fijo.
- **Reparto del mes:** la torta va en Inicio, debajo de la categoría principal y nunca arriba. Suma lo mismo que el total, con los fijos como una porción aparte, y cada porción tiene nombre, monto y porcentaje al lado.
- **Teclado:** nunca dos a la vez. Los números se escriben con el de la app en el recuadro marcado; para un nombre, el de la app se esconde.
- **Dictado:** la pestaña desde la que se dicta decide el tipo (gasto, cuotas, fijo o ingreso) y siempre se muestra lo entendido, editable, antes de guardar.
- **Capturas de Mercado Pago:** se leen en el celular, nunca se mandan afuera. Los gastos vienen marcados; la plata que entró, no. Lo repetido no se carga dos veces.
- **Seguridad:** la app solo corre su propio código y solo se conecta con las cotizaciones. Cada versión se prepara con `python3 publicar.py N`; si se cambia el código sin eso, no abre. Lo que viene de un archivo se valida campo por campo.
- **Bloqueo:** opcional. Huella o cara del celular, con PIN de 6 números de respaldo. Tapa la app, no cifra: no prometer más que eso.
- **Capturas:** cada una se lee dos veces, en dos tamaños. Si un monto no coincide, va primero, marcado y editable. Nunca cargar en silencio un número dudoso.
- **Tutorial:** cinco pasos, solo la primera vez y siempre salteable. Muestra piezas de la app con datos inventados, no capturas. Si cambia una función importante, se actualiza.
- **Ahorro:** es el objetivo de la app. En Inicio va debajo de la categoría principal y arriba del reparto, sin pestaña nueva. Cada meta tiene su barra en cuatro tramos, con color y palabras según el avance, y se ve cuánto se guardó cada mes. Lo guardado no es un gasto: se descuenta de la plata del mes y no mueve el límite puesto a mano. Las metas en dólares quedan aparte.
- **Plata del mes:** es el número grande de Inicio (sueldo más extras, menos lo guardado). Debajo solo van lo gastado y el límite: arriba no se suman más textos.
