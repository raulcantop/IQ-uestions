# Registro de uso de IA - IQ-uestions (Angular)

## 1. Herramienta utilizada
- **Claude:** usada como apoyo constante para aprender Angular por nuestra cuenta (no lo hemos dado en clase) y para ir resolviendo dudas sobre cada parte del proyecto, además de añadir comentarios claros con los que estudiar el código.

---

## 2. Para qué la hemos usado
En general, fuimos consultando a Claude para entender y construir **cada función y apartado que necesitábamos crear** en la web:
- **Crear el proyecto:** usar Angular CLI (`ng new`) y entender para qué sirve cada archivo de la estructura.
- **Estructura y componentes:** dividir la aplicación en componentes standalone (`HeaderComponent`, `QuestionComponent`, `QuizComponent`, `ResultComponent`), cada uno con su `.ts`, `.html` y `.css`, y comunicarlos de padre a hijo con `input()` y de hijo a padre con `output()`.
- **Estado con signals:** usar `signal()` y `computed()` para la pregunta actual, los puntos, la respuesta elegida y el porcentaje de aciertos.
- **Formulario con validación:** pedir el nombre del jugador con `[(ngModel)]` (FormsModule) y no dejar empezar si tiene menos de 2 letras.
- **Plantillas con `@if` y `@for`:** pintar las respuestas y el ranking recorriendo arrays con `track`, y mostrar la pantalla de inicio, el test o el resultado según el momento.
- **Ranking en `localStorage`:** guardar las 5 mejores partidas para que no se pierdan al recargar, con un aviso si falla.
- **Comentarios y guía de estudio:** pedir explicaciones sencillas dentro de cada archivo para comprender el código y prepararnos la defensa en clase.

---

## 3. Qué tuvimos que corregir o ajustar durante el desarrollo
- **Error al pasar de la última pregunta:** al principio, al pulsar "Siguiente" en la última pregunta, el índice se salía del array y no había pregunta que mostrar. Lo arreglamos con un `computed` llamado `terminado` que, cuando se acaban las preguntas, muestra el `ResultComponent`.
- **Cambiar la respuesta después de elegir:** se podía pulsar otra respuesta y sumar puntos de más. Desactivamos los botones (`[disabled]`) en cuanto se elige una y añadimos una comprobación en `elegir()`.
- **`ngModel` dentro del formulario:** para que `[(ngModel)]` funcione dentro de un `<form>` hay que ponerle `name` al input e importar `FormsModule` en el componente.
- **Botón "Siguiente" en la última pregunta:** cambiamos su texto a "Ver resultado" para que se entienda que el test termina.
- **Comprobar errores de compilación:** usamos `ngc` para revisar que las plantillas no tuvieran errores antes de arrancar con `ng serve`.
