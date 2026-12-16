import { clearProgress } from './progress-store.js'

const controls = document.querySelector('[data-progress-settings]')
const button = controls.querySelector('button')
const status = controls.querySelector('[role=status]')

controls.hidden = false
button.addEventListener('click', async () => {
  if (!window.confirm('Clear saved lessons, practice scores, and filters for all LangCentral courses in this browser?')) return
  button.disabled = true
  status.textContent = await clearProgress()
    ? 'Saved progress cleared.'
    : 'The browser did not allow LangCentral to clear the saved progress.'
  button.disabled = false
})
