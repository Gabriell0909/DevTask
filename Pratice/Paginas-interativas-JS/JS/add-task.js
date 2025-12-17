import { dialogShow, addTask, confirmButton, inputText, list, icons } from './constants.js'

function createElements() {
  const li = document.createElement('li')
  const h3 = document.createElement('h3')
  const span = document.createElement('span')
  const btnEdit = document.createElement('button')
  const btnDelete = document.createElement('button')
  const btnChecked = document.createElement('button')

  return { li, h3, span, btnEdit, btnDelete, btnChecked }
}

function tagId(li, h3, span, btnEdit, btnDelete, btnChecked) {
  li.id = 'taskItem'
  h3.id = 'titleTask'
  span.id = 'containerSpan'
  btnEdit.id = 'editTask'
  btnDelete.id = 'deleteTask'
  btnChecked.id = 'checkedTask'
}

function addElement() {
  const { li, h3, span, btnEdit, btnDelete, btnChecked } = createElements()
  tagId(li, h3, span, btnEdit, btnDelete, btnChecked)

  h3.textContent = inputText.value.trim()

  li.appendChild(h3)
  li.appendChild(span)

  span.appendChild(btnEdit)
  span.appendChild(btnDelete)
  span.appendChild(btnChecked)

  btnEdit.innerHTML = icons[0]
  btnDelete.innerHTML = icons[1]
  btnChecked.innerHTML = icons[2]

  list.appendChild(li)

  document.body.insertBefore(li, list)
}

export const openModal = () => {
  addTask.addEventListener('click', () => {
    inputText.value = ''
    dialogShow.showModal()
  })

  confirmButton.addEventListener('click', () => {
    if (addElement) {
      dialogShow.close()
    }
    addElement()
  })
}
