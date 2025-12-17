// document.body.onload = addElement

function addElement() {
  const novaDiv = document.createElement('div')
  //isso cria uma nova div dentro do documento hmtl

  const novoConteudo = document.createTextNode('tu tu tu tu max verstappen')
  //o metodo createTextNode cria um novo conteudo para ser usado dentro da div

  novaDiv.appendChild(novoConteudo)
  //isso adiciona o conteudo criado a recem criada div

  const divExistente = document.getElementById('div1')
  document.body.insertBefore(novaDiv, divExistente)
}

addElement()
