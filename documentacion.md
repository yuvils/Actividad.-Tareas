# List Colorida — Taller de Ingenieria de software🎨

## 1. Descripción del Proyecto
Esta aplicación web permite **gestionar tareas de manera dinámica e interactiva**, brindando la opción de **agregar, marcar como completadas y eliminar tareas**.  
El diseño está basado en una **paleta de colores pasteles** para lograr una interfaz atractiva, amigable y moderna.  
El proyecto demuestra el uso integrado de **HTML, CSS y JavaScript** para construir una aplicación web funcional, estética y responsiva.

---

## 2. Tecnologías Utilizadas
- **HTML5:** estructura semántica de la aplicación (header, main, section, footer).  
- **CSS3:** diseño visual con paleta pastel, estilos responsivos y efectos suaves.  
- **JavaScript (Vanilla):** interactividad, manipulación del DOM, validaciones y persistencia de datos con `localStorage`.

---

## 3. Instrucciones de Uso
1. Abre el archivo `index.html` en tu navegador (Chrome, Firefox, Edge).  
2. Escribe una tarea en el campo de texto y presiona **Enter** o haz clic en **“Agregar”**.  
3. Haz clic en el cuadro a la izquierda de cada tarea para marcarla como completada.  
4. Usa los botones de filtro para ver **todas**, **pendientes** o **completadas**.  
5. Pulsa **“🧹 Eliminar completadas”** para limpiar la lista.  
6. Usa el botón 🌙 del encabezado para alternar entre modo **claro** y **oscuro**.

---

## 4. Proceso de Desarrollo
Durante el desarrollo se siguieron las buenas prácticas de programación:
- Se utilizó HTML semántico con etiquetas como `<header>`, `<main>` y `<section>`.  
- El CSS se organizó mediante variables (`:root`) para personalizar los colores pastel.  
- En JavaScript se implementó una estructura modular para manejar tareas y eventos.  
- Se utilizó `localStorage` para que las tareas se mantengan al cerrar el navegador.  

### Desafíos encontrados
- Evitar que se agreguen tareas vacías o con solo espacios.  
- Mantener el diseño pastel sin perder contraste ni legibilidad.  
- Controlar los cambios de tema sin recargar la página.

### Soluciones implementadas
- Validación de entradas con `trim()` para impedir tareas vacías.  
- Uso de variables CSS (`--accent-1`, `--accent-2`, etc.) para equilibrar tonos pasteles.  
- Implementación del cambio de tema mediante un atributo `data-theme` controlado con JavaScript.

---

## 5. Posibles Mejoras Futuras
- Añadir la opción de **editar tareas directamente** desde la lista.  
- Implementar **arrastrar y soltar (drag & drop)** para reordenar tareas.  
- Incluir **notificaciones o recordatorios automáticos**.  
- Sincronizar las tareas con una base de datos en línea.

---

## 6. Autores
**Nombres:** Yuvilis Lamprea Torres & Fernando Trujillo Maya
**Materia:** Ingenieria de software
**Fecha de entrega:** 5 de noviembre de 2025
