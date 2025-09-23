// creacion Array amigos

const amigos = [];

// Adiciona el nombre desde con el  id "amigo"
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombreAmigo = input.value.trim();  //Elimina espacios el principio y fin 

  if (nombreAmigo === '') {
    alert('Debe incluir un valor no permite vacio...');
    return;
  }
  if (amigos.indexOf(nombreAmigo) !== -1) {
    alert('Ya existe en la lista este amigo.....');
    return;
  }

  amigos.push(nombreAmigo);  // Agrega al Array al final 
  input.value = ''; // Inicializa valor
  input.focus();

  // borrar resultado  - muestro lista
  document.getElementById('resultado').innerHTML = '';
  mostrarLista();
}

// pinto la lista en el ul con id "listaAmigos"
function mostrarLista() {
  const ul = document.getElementById('listaAmigos');
  ul.innerHTML = '';
  amigos.forEach((nombreAmigo) => {
    const li = document.createElement('li');
    li.textContent = nombreAmigo;
    ul.appendChild(li);
  });
}

// Identifica amigo secreto 

function sortearAmigo() {
  if (amigos.length === 0) {
    alert('Agregar al menos un nombre.'); // valida Array tiene elementos
    return;
  }
  const indice = Math.floor(Math.random() * amigos.length);
  const elegido = amigos[indice];

  const ulResultado = document.getElementById('resultado');
  ulResultado.innerHTML = '';
  const li = document.createElement('li');
  li.textContent = "Tu amigo secreto es : " + elegido;
  ulResultado.appendChild(li);
} 



