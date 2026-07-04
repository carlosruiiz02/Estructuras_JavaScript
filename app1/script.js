let animales = ['Perro', 'Gato', 'Elefante', 'León', 'Tigre'];
console.log('Array inicial:', animales);

function agregarInicio() {
  const nuevo = prompt('Añadir animal al inicio:');
  if (nuevo) {
    animales.unshift(nuevo);
    console.log('unshift() ->', nuevo, '| Array actual:', animales);
  }
}
function agregarFinal() {
  const nuevo = prompt('Añadir animal al final:');
  if (nuevo) {
    animales.push(nuevo);
    console.log('push() ->', nuevo, '| Array actual:', animales);
  }
}
function eliminarTercero() {
  const eliminado = animales.splice(2, 1);
  console.log('splice(2,1) -> eliminado:', eliminado, '| Array actual:', animales);
}
function imprimirArray() {
  console.log('Array actual:', animales);
  document.getElementById('resultado').textContent = JSON.stringify(animales, null, 2);
}
