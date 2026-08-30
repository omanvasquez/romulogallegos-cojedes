# PLAN MAESTRO DE ARQUITECTURA: ARCHIVO DIGITAL RÓMULO GALLEGOS

## 1. OBJETIVO DEL PROYECTO
Crear un "Museo Digital" y archivo de consulta estático para el Municipio Rómulo Gallegos (Las Vegas, Estado Cojedes). 
* **Audiencia principal:** Estudiantes, profesores e investigadores locales.
* **Filosofía de diseño:** Cero mantenimiento, alta velocidad de carga, SEO agresivo para búsquedas escolares y accesibilidad total.
* **Línea roja (Lo que NO se debe hacer):** Cero contenido dinámico, cero bases de datos, cero paneles de administración, cero contenido político o burocrático de la alcaldía actual.

## 2. STACK TECNOLÓGICO (El Motor)
* **Framework Frontend:** Astro (ideal para sitios estáticos basados en contenido) o HTML/Tailwind CSS puro.
* **Gestión de Datos:** Archivos estáticos (`.md` o `.json`) dentro del repositorio. Sin llamadas a APIs externas ni bases de datos.
* **Hosting y Despliegue:** Firebase Hosting. Costo de mantenimiento: $0.00.

## 3. ARQUITECTURA DE LA INFORMACIÓN (Mapa del Sitio)
1. **Inicio / Portada:** Resumen visual del municipio, buscador interno ligero (opcional, basado en JS estático) y accesos rápidos.
2. **Símbolos e Identidad:** 
   * Bandera, Escudo e Himno (con función de copiar texto para estudiantes).
3. **Historia Local (Línea de Tiempo):** 
   * Formación de Las Vegas, mitos, leyendas y evolución histórica.
4. **Geografía y Entorno:** 
   * Demografía, clima, relieve, hidrografía, flora y fauna.
5. **Cultura y Sociedad:** 
   * Biografías ilustres (José Peña, Isora Molina, escritores, poetas).
   * Reseñas de instituciones (Casa de la Cultura, liceos).

## 4. INSTRUCCIONES PARA EL AGENTE (ANTIGRAVITY)
Cuando se invoque a Antigravity para construir secciones, se deben aplicar las siguientes reglas estrictas:
* **Generación Estática:** Prohibido configurar Firebase Auth, Firestore o Cloud Functions. Solo inicializar `firebase hosting`.
* **Diseño Funcional:** Los componentes deben lucir como una enciclopedia moderna (tipo Wikipedia limpia o Notion).
* **Copiar y Pegar:** Los bloques de texto densos (como el himno o biografías) deben ser fáciles de seleccionar y copiar desde dispositivos móviles.
* **Rendimiento:** Las imágenes históricas deben optimizarse en formato WebP para garantizar tiempos de carga mínimos.

## 5. FLUJO DE TRABAJO ESTABLECIDO
1. Inicializar el proyecto con el stack estático aprobado.
2. Crear la estructura de componentes visuales (Layouts, Cards, Timelines).
3. Inyectar el contenido en texto plano rescatado del sitio anterior.
4. Ejecutar el build estático y desplegar en Firebase Hosting.
