import { curso, estudiantes } from "./datos.js";
import reporte from "./calculos.js";

// Spread de objeto (reemplaza Object.assign) y de arreglo (reemplaza concat)
const nuevo = { ...estudiantes[0], nombre: "Ana María" };
const todos = [...estudiantes, nuevo];

// Salida en consola y en la página
console.log(`Curso: ${curso}`);
document.querySelector("#curso").textContent = `Curso: ${curso}`;

const listaReportes = document.querySelector("#reportes");
todos.forEach(estudiante => {
  const linea = reporte(estudiante);
  console.log(linea);
  listaReportes.innerHTML += `<li>${linea}</li>`;
});