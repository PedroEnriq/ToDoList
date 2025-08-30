function adicionarTarefa(){
    let input = document.querySelector("input").value
    let li = document.createElement("li")
    if(input === ""){
        alert('Escreva a tarefa antes de adicionar!')
    }else{
        li.innerHTML = '<span onclick="concluirTarefa(this)"><i class="fa-solid fa-square-check"></i></span>'+ input + '<span onclick="removerTarefa(this)"><i class="fa-solid fa-square-xmark"></i></span>'
        document.querySelector("ul").appendChild(li)
    }
    document.querySelector("input").value = ""
}

function removerTarefa(li){
    li.parentElement.remove()
}

function concluirTarefa(span){
    span.parentElement.style.backgroundColor = "#005300"; // Muda a cor de fundo do item da lista (li)
    span.parentElement.style.textDecoration = "line-through"; // Opcional: Adiciona um risco no texto4
}

document.querySelector("input").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});