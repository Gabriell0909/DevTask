// A documentação do dialog ocorre pelo fato de que o js
// não irá identificar que o id passado dentro do querySelector
// e um dialog, o que impede o funcionamento e ausência do metodo
// .showModal().
// assim o objeto e tipado como um elemento dialog do html.,

/** @type {HTMLDialogElement} */
const d1 = document.querySelector('#d1')

/** @type {HTMLDialogElement} */
const d2 = document.querySelector('#d2')

const btn1 = document.querySelector('#btn1')
const btn2 = document.querySelector('#btn2')

btn1.addEventListener('click', () => {
  d1.showModal()
})

btn2.addEventListener('click', () => {
  d2.showModal()
})
