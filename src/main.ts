import './style.css'

// Create a free key at https://web3forms.com (it is safe to publish).
// The contact form stays hidden until a key is set here.
const WEB3FORMS_ACCESS_KEY: string = 'a1d829e2-0c2f-4ff3-bb1d-6892478b92f9'

const form = document.querySelector<HTMLFormElement>('#contact-form')
const button = form?.querySelector<HTMLButtonElement>('button[type="submit"]')
const status = document.querySelector<HTMLParagraphElement>('#form-status')

if (form && button && status && WEB3FORMS_ACCESS_KEY) {
  form.hidden = false

  form.addEventListener('submit', async (event) => {
    event.preventDefault() // stop the browser from reloading the page

    const data = new FormData(form)
    data.append('access_key', WEB3FORMS_ACCESS_KEY)
    data.append('subject', 'New message from your portfolio')

    button.disabled = true
    status.textContent = 'Sending…'

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error(result.message)

      form.reset()
      status.textContent = 'Thank you, your message has been sent.'
    } catch {
      status.textContent =
        'Sorry, your message could not be sent. Please email mashrifa1610@gmail.com instead.'
    } finally {
      button.disabled = false
    }
  })
}
