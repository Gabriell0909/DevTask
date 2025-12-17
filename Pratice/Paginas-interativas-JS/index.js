import { openModal } from './JS/add-task.js'
function init() {
  try {
    openModal()
  } catch (e) {
    console.debug(e)
  }
}

init()
