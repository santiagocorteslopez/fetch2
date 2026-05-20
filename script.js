// Ejemplo de cómo enviar datos al servidor
const nuevoPost = {
  title: 'Mi nuevo post',
  body: 'Este es el contenido del post enviado con fetch',
  userId: 1
};

fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST', // Definimos el método
  body: JSON.stringify(nuevoPost), // Convertimos el objeto JS a string JSON
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})
.then(response => response.json())
.then(json => {
  console.log('Respuesta del servidor:', json);
  alert('Post creado con éxito (simulado)');
});

