const form = document.querySelector('[data-lesson-check]')
if (form) {
  form.hidden = false
  const result = form.querySelector('[data-result]')
  const explanation = form.parentElement.querySelector('[data-explanation] p:last-child')
  form.addEventListener('submit', event => {
    event.preventDefault()
    const correct = new FormData(form).get('answer') === form.dataset.answer
    result.textContent = correct ? 'Correct. ' + explanation.textContent
      : 'Try again, or open the explanation below.'
    result.dataset.status = correct ? 'correct' : 'retry'
  })
}
