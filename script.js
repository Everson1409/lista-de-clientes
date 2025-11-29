// Selecionar no ul com a lista de tarefas do HTML
const tarefas = document.getElementById("listaTarefas");
// Faz uma requisição GET para API externa para buscar todas as tarefas 
fetch("https://crudcrud.com/api/c50ef339aa094bcc9d02441162fab29f/tarefas")
.then(response => response.json()) // Converte o corpo em JSON
.then((listaDeTarefas)=> {
    // Itera sobre cada tarefa do array
    listaDeTarefas.forEach(tarefa => {
        //Cria um novo elemento de lista (<li>) para cada tarefa
        const item = document.createElement("li");
        // Define o conteúdo HTML do item incluindo botão
        item.innerHTML =`${tarefa.descricao}<button onclick="remove(${tarefa._id})">X</button>`;
        //Adiciona um novo item à lista de tarefas do HTML
        tarefas.appendChild(item);
        
    });
}) 
// Adiciona um ouvinte de evento click no botão "adicionar"
document.getElementById("add").addEventListener("click" , () => {
    // Pega a discrição que o usúario adicionou no input com o ID "tarefa"
    const descricao = document.getElementById("tarefa").value;
    // faz uma requisição POST para a API externa para criar a tarefa
    fetch("https://crudcrud.com/api/c50ef339aa094bcc9d02441162fab29f/tarefas" , {
        // Definido como POST, mais poderia ser GET,POST,PUT ou DELETE  
       method: "POST",
       // Definimos o cabeçalhos da requisição, com o tipo de conteúdo JSON
       headers: {
        "Content-Type" : "application/json"
       },
       // Convertemos um objeto JS para uma string JSON e passamos no corpo
       body: JSON.stringify({descricao:descricao})
    })
    .then(response => response.json())
    .then((tarefa) => {
        //Cria um novo elemento de lista (<li>) para cada tarefa
        const item = document.createElement("li");
        // Define o conteúdo HTML do item incluindo botão
        item.innerHTML =`${tarefa.descricao}<button onclick="remove(${tarefa._id})" >X</button>`;
        //Adiciona um novo item à lista de tarefas do HTML
        tarefas.appendChild(item);
    })
})
