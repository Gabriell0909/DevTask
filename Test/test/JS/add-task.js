import { dialogShow, addTask, confirmButton, inputText } from './constants.js'
import { addElement } from '../components/add-task-components.js'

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
