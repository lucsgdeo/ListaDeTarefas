(() => {
    const input = document.getElementById('input');
    const ul = document.getElementById('lista')

    puxarListaDoLocalStorage()

    document.addEventListener('keypress', e => {
        const texto = input.value

        if (e.key === 'Enter') {
            if (!input.value) return
            const li = criaLi(texto)
            adicionarItemALista(li)
        }
    });

    document.addEventListener('click', e => {
        const texto = input.value
        const elemento = e.target

        if (elemento.id === 'adicionar') {
            if (!input.value) return
            const li = criaLi(texto)
            adicionarItemALista(li)
        }

        if (elemento.id === 'limpar') {
            limpaLista()
        }

        if (elemento.classList.contains('apagarTarefa')) {
            elemento.parentElement.remove()
            salvarListaDeTarefas()
        }
    });

    function adicionarItemALista(li) {
        ul.appendChild(li)
        input.value = ''
        input.focus()
        salvarListaDeTarefas()

    }

    function criaLi(texto) {
        const li = document.createElement('li')
        const p = document.createElement('p')
        p.innerHTML = texto;
        li.appendChild(criaBotaoDeletar())
        li.appendChild(p)

        return li;
    }

    function criaBotaoDeletar() {
        const button = document.createElement('Button');
        button.innerText = 'Apagar';
        button.setAttribute('class', 'apagarTarefa')

        return button;
    }

    function limpaLista() {
        ul.innerHTML = ''
        input.value = ''
        input.focus()
        salvarListaDeTarefas()
    }

    function salvarListaDeTarefas() {
        const tarefasParaSalvar = []

        for (const child of ul.children) {
            const texto = child.innerText.replace("Apagar\n\n", '')
            tarefasParaSalvar.push(texto)

        }

        const tarefasJson = JSON.stringify(tarefasParaSalvar)

        localStorage.setItem('tarefas', tarefasJson)
    }

    function puxarListaDoLocalStorage() {
        const tarefasJson = localStorage.getItem('tarefas')
        const tarefas = JSON.parse(tarefasJson)

        if (tarefas) {
            for (const tarefa of tarefas) {
                adicionarItemALista(criaLi(tarefa))
            }
        }
    }
})()