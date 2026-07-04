let arreglo = ['manzana', 'pera', 'manzana', 'uva', 'pera'];
let conjunto;
let mapa;
console.log('Array inicial:', arreglo);

function transformarASet() {
  conjunto = new Set(arreglo);
  console.log('new Set(array) ->', conjunto);
}
function transformarAMap() {
  if (!conjunto) conjunto = new Set(arreglo);
  mapa = new Map();
  [...conjunto].forEach((valor, indice) => {
    mapa.set(indice, valor);
  });
  console.log('Array/Set transformado a Map ->', mapa);
}
function imprimirMap() {
  if (!mapa) {
    console.log('Aún no se ha creado el Map.');
    document.getElementById('resultado').textContent = 'Primero transforma el array en Map.';
    return;
  }
  console.log('Map actual:', mapa, '| size:', mapa.size);
  let texto = '';
  mapa.forEach((valor, clave) => {
    texto += clave + ' => ' + valor + '\n';
  });
  document.getElementById('resultado').textContent = texto;
}
