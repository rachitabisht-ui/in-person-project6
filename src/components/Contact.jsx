// Contact
// State it needs: what has the user typed, and which fields have errors? (two objects)
// plus a boolean for whether the form was just submitted successfully.

import { useState } from 'react'

const emptyForm = { name: '', email: '', subject: '', message: '' }

// Returns an error message for one field, or '' if the value is fine.
// Pure function: it only looks at its inputs, so it's easy to reuse on blur and on submit.
function validateField(name, value) {
  const trimmed = value.trim()

  if (name === 'name') {
    if (trimmed === '') return 'Name is required'
  }
  if (name === 'email') {
    if (trimmed === '') return 'Email is required'
    if (!trimmed.includes('@')) return 'Please enter a valid email address'
  }
  if (name === 'message') {
    if (trimmed === '') return 'Message is required'
    if (trimmed.length < 10) return 'Message must be at least 10 characters'
  }
  return '' // subject is optional, so it never has an error
}

function Contact() {
  // Controlled form: state is the single source of truth for every input's value.
  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  // ONE change handler for all fields. It reads which field changed from e.target.name,
  // and uses a computed property name [name] to update just that key.
  const handleChange = (e) => {
    const { name, value } = e.target

    // Immutable update: copy the old object with ...prev, then overwrite one key.
    // (formData[name] = value would mutate state, and React would not re-render.)
    setFormData(prev => ({ ...prev, [name]: value }))

    // As the user types into a field that had an error, clear that field's error.
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }

    // Typing again hides the old success message.
    if (isSubmitted) setIsSubmitted(false)
  }

  // Leaving a field (blur) validates just that one field.
  const handleBlur = (e) => {
    const { name, value } = e.target
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validate all three required fields at once.
    const newErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message),
    }
    setErrors(newErrors)

    const hasErrors = Object.values(newErrors).some(message => message !== '')
    if (hasErrors) return // don't submit

    console.log('Form submitted with data:', formData)
    setIsSubmitted(true)
    setFormData(emptyForm) // reset every field to an empty string
  }

  // Small helper so each input gets "error" or "success" styling from state.
  const fieldClass = (name) => {
    if (errors[name]) return 'error'
    return ''
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <h2>Get In Touch</h2>
        <div className="contact-content">
          <p>I'm always interested in hearing about new opportunities and projects. Feel free to reach out!</p>

          {/* noValidate: turn off the browser's built-in popups so our React validation shows instead */}
          <form id="contact-form" className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={fieldClass('name')}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={fieldClass('email')}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group form-group-full">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group form-group-full">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={fieldClass('message')}
                ></textarea>
                {errors.message && <span className="error-message">{errors.message}</span>}
              </div>

              <div className="form-group form-group-full">
                <button type="submit" className="btn btn-primary">Send Message</button>
              </div>
            </div>

            {/* Conditional rendering: only shows after a valid submit */}
            {isSubmitted && (
              <div className="success-message">
                Thank you! Your message has been sent successfully.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
