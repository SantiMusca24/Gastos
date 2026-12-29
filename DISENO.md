# Diseño

- **Espacios:** múltiplos de 8, con medios pasos de 4 y 12.
- **Letra:** Onest. Tamaños 13, 16, 20, 25, 31 y 39, y el total hasta 61. A 13 px, peso 500 o más.
- **Bordes:** el contenido arranca a 16 px; dentro de una tarjeta, a 33.
- **Color:** los neutros son azules (`--bg`, `--ink`, `--soft`, `--line`, `--card`). `--pri` es para acciones y `--hot` para avisos.
- **Avisos:** siempre con palabras; el color acompaña.
- **Sombras:** `--s1` para tarjetas y `--s2` para lo que flota, teñidas de azul.
- **Vidrio:** tarjetas sin desenfoque, barra con 20 px y ventanas con 32. Si el celular va lento, la clase `liviano` lo saca.
- **Luz:** `--luz` cambia con el estado del mes y `--luz2` con la categoría que más pesa.
- **Íconos:** Lucide.
- **Navegación:** barra flotante que se achica al bajar; deslizar cambia de sección; el + apretado abre el menú; el botón Atrás del celular cierra o vuelve.
- **Textos:** voseo, datos concretos, botones de una línea.

Al subir un cambio hay que aumentar la versión en `index.html`, `version.json` y `sw.js`.
