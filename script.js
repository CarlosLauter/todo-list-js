let tarefas = []
let id = 0

function adicionar () {
    let input = document.getElementById('input')
    let valor = input.value.trim()

    if (valor === '') {
        return
    }

    let tarefa = {
        nome: valor,
        id: id,
        concluida: false
    }

    id++

    tarefas.push(tarefa)
    salvarTarefas()
    input.value = ''

    criarElementos(tarefa)

    atualizarContadores()

    const container = document.getElementById('lista-container')

        container.style.transform = 'scale(1.01)'

    setTimeout(() => {
        container.style.transform = 'scale(1)'
    }, 150)

    
}

function atualizarContadores () {
    let contador_total = document.getElementById('contador_total')
    contador_total.innerText = 'Quantidade de tarefas: ' + tarefas.length
    let contador_concluidas = document.getElementById('contador_concluidas')
    contador_concluidas.innerText = 'Quantidade de tarefas concluídas: ' + tarefas.filter(item => item.concluida).length
    let contador_restantes = document.getElementById('contador_restantes')
    contador_restantes.innerText = 'Quantidade de tarefas restantes: ' + tarefas.filter(item => !item.concluida).length
}

function limparConc() {
    tarefas = tarefas.filter(t => t.concluida === false)

    let lista = document.getElementById('lista')
    lista.innerHTML = ''

    tarefas.forEach(tarefa => {
        criarElementos(tarefa)
    })

    atualizarContadores()
    salvarTarefas()
}

function criarElementos(tarefa){
    let lista = document.getElementById('lista')
    let li = document.createElement('li')
    li.innerText = tarefa.nome

    if (tarefa.concluida) {
    li.classList.add('concluida')
    }

    let btn = document.createElement('button')
    btn.innerHTML = tarefa.concluida 
    ? '<i class="fa-solid fa-rotate-left"></i>' 
    : '<i class="fa-solid fa-check"></i>'
    btn.classList.add('botaoLista')
    
    let btnExcluir = document.createElement('button')
    btnExcluir.innerHTML = '<i class="fa-solid fa-trash"></i>'
    const actions = document.createElement('div')
    actions.classList.add('actions')

    actions.appendChild(btn)
    actions.appendChild(btnExcluir)

    li.appendChild(actions)
    lista.appendChild(li)

    btn.onclick = function () {
        tarefa.concluida = !tarefa.concluida
        li.classList.toggle('concluida')
        btn.innerHTML = tarefa.concluida 
    ? '<i class="fa-solid fa-rotate-left"></i>' 
    : '<i class="fa-solid fa-check"></i>'
        atualizarContadores()
        salvarTarefas()
        
    }

    btnExcluir.onclick = function () {
    li.classList.add('removendo')

    setTimeout(() => {
        li.remove()
        tarefas = tarefas.filter(t => t.id !== tarefa.id)
        atualizarContadores()
        salvarTarefas()
    }, 300)

}
    
}

let input = document.getElementById('input')

input.addEventListener('keydown', function(e){
    
    if (e.key === 'Enter'){
        adicionar()
    }
})

function salvarTarefas() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
}

function carregarTarefas() {
    const dados = localStorage.getItem('tarefas')

    if (dados) {
        tarefas = JSON.parse(dados)

        tarefas.forEach(tarefa => {
            criarElementos(tarefa)
        })

        atualizarContadores()

        id = tarefas.length > 0 
            ? Math.max(...tarefas.map(t => t.id)) + 1 
            : 0
    }
}

function mostrarTudo() {
    renderizarLista(tarefas)
}

function mostrarConc() {
    renderizarLista(tarefas.filter(t => t.concluida))
}

function mostrarFalta() {
    renderizarLista(tarefas.filter(t => !t.concluida))
}


function renderizarLista(listaFiltrada) {
    let lista = document.getElementById('lista')
    lista.innerHTML = ''

    listaFiltrada.forEach(tarefa => {
        criarElementos(tarefa)
    })
}

carregarTarefas()