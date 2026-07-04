let libros = new Set(['Cien años de soledad', 'Don Quijote', '1984', 'El Principito', 'Rayuela']);
console.log('Set inicial:', libros);

function agregarLibro() {
  const nuevo = prompt('Título del libro a añadir:');
  if (nuevo) {
    libros.add(nuevo);
    console.log('add() ->', nuevo, '| Set actual:', libros);
  }
}
function eliminarLibro() {
  const elegido = prompt('Título del libro a eliminar:');
  const eliminado = libros.delete(elegido);
  console.log('delete() ->', elegido, '| Existe:', eliminado, '| Set actual:', libros);
}
function imprimirSet() {
  console.log('Set actual:', libros, '| size:', libros.size);
  document.getElementById('resultado').textContent = [...libros].join('\n');
}
