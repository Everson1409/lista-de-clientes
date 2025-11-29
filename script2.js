// Seleciona o UL com a lista de clientes
const lista = document.getElementById("listaClientes");

// Faz uma requisição GET para buscar todos os clientes
fetch(`https://crudcrud.com/api/c50ef339aa094bcc9d02441162fab29f/clientes`)
  .then(response => response.json())
  .then((clientes) => {  
    clientes.forEach(c => {
      const item = document.createElement("li");
      item.innerHTML = `${c.descricao} <button onclick="remove('${c._id}')">X</button>`;
      lista.appendChild(item); 
    });
  });


// Evento do botão de cadastrar
document.getElementById("cadastrar").addEventListener("click", () => {

  const descricao = document.getElementById("cliente").value;

  fetch(`https://crudcrud.com/api/c50ef339aa094bcc9d02441162fab29f/clientes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ descricao: descricao })
  })
    .then(response => response.json())
    .then((novoCliente) => {
      const item = document.createElement("li");
      item.innerHTML = `${novoCliente.descricao} <button onclick="remove('${novoCliente._id}')">X</button>`;
      lista.appendChild(item); 
    });

});
