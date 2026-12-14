export function setupPicker() {
  const panels = document.querySelectorAll<HTMLElement>('[data-extra]')
  for (const panel of panels) {
    const results = panel.querySelector<HTMLElement>('.results')!
    const cards = [...results.querySelectorAll<HTMLElement>('article')]
    const choices = panel.querySelectorAll<HTMLButtonElement>('button[data-list]')
    panel.querySelector('h3')!.hidden = true
    panel.querySelector<HTMLElement>('.priorities')!.hidden = false
    for (const button of choices) {
      button.addEventListener('click', () => {
        const selected: number[] = JSON.parse(button.dataset.list!)
        choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)))
        // Keep DOM and keyboard order aligned, even when the selected group changes.
        const visible = selected.map(index => cards[index])
        visible.forEach(card => { card.hidden = false })
        results.replaceChildren(...visible)
      })
    }
  }
}
