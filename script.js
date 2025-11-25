const textArea = document.getElementById("textArea");
const charCount = document.getElementById("charCount");
const maxChars = 150;

// Evento que detecta cada vez que el usuario escribe
textArea.addEventListener("input", () => {
  const length = textArea.value.length;

  // Actualiza el número de caracteres en pantalla
  charCount.textContent = length;

  // Si llega al límite, cambia el estilo del textarea
  if (length >= maxChars) {
    textArea.classList.add("limit-reached");
  } else {
    textArea.classList.remove("limit-reached");
  }
});
