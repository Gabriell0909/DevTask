const acoes = ['editar', 'deletar', 'concluir']

// um forEach e um metodo para percorrer um array,
// e de maneira que não há necessidade de uma clausula para quebra do loop

// ele possui alguns parametros sendo um deles obrigatório que representa
// os itens do array

acoes.forEach((item, i) => {
  console.log(`Ação ${i}: ${item}`)
})
