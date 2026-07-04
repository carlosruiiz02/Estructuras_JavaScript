const meses = new Map([
  [1, 'Enero'], [2, 'Febrero'], [3, 'Marzo'], [4, 'Abril'],
  [5, 'Mayo'], [6, 'Junio'], [7, 'Julio'], [8, 'Agosto'],
  [9, 'Septiembre'], [10, 'Octubre'], [11, 'Noviembre'], [12, 'Diciembre'],
]);
console.log('Map inicial:', meses);

function comprobarMes5() {
  const existe = meses.has(5);
  console.log('has(5) ->', existe, '| get(5) ->', meses.get(5));
  if (existe) {
    alert('El mes 5 existe: ' + meses.get(5));
  } else {
    alert('El mes 5 no existe en el map');
  }
}
function agregarMesesVerano() {
  meses.set('verano', ['Junio', 'Julio', 'Agosto']);
  console.log('set("verano", [...]) | Map actual:', meses);
}
function imprimirMap() {
  console.log('Map actual:', meses, '| size:', meses.size);
  let texto = '';
  meses.forEach((valor, clave) => {
    texto += clave + ' => ' + valor + '\n';
  });
  document.getElementById('resultado').textContent = texto;
}
