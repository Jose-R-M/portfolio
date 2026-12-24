# Portfolio profesional JRM — edición fiel al original
Web estática compatible con GitHub Pages. Conserva el estilo original negro y dorado, la marca JRM, marco, portada, estructura y navegación. La nueva trama del fondo utiliza líneas técnicas CSS en lugar de la imagen generada por IA.

## Ver la web
Descomprime el ZIP y abre index.html. Para probar también el portapapeles en local:

    python -m http.server 8000

Abre http://localhost:8000.

## Añadir placas
El archivo pcb-catalog.js contiene la lista BOARDS. Cada elemento define el identificador, nombre, categoría, estado verificable, imagen opcional, descripción y detalles técnicos en español, inglés y catalán. Copia una entrada, edita su contenido y añade la imagen correspondiente en assets/. La galería, filtros y ficha se actualizan automáticamente. No incluyas esquemas, documentación ni fotografías confidenciales sin autorización.

- Hay cinco diseños con render de diseño extraídos del portfolio PDF y un temporizador en desarrollo sin imagen.
- Los diseños de la familia de controladores se distinguen de la placa industrial evaluada y no fabricada.
- El temporizador se presenta como en desarrollo, sin resultados de validación.
- Los renders anonimizados/retocados no se presentan como fotografías reales.

## Publicación
Guarda una copia del repositorio Jose-R-M/portfolio. Sustituye su contenido de raíz por los archivos del ZIP y confirma el commit en la rama que publica GitHub Pages. Conserva CNAME (www.jrmelero.es). No se ha modificado la web publicada ni DNS. Verifica antes de publicar información de contacto, CV, estados y autorización de imágenes. El formulario abre el cliente local de correo, no envía datos a un servidor.
