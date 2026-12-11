import Reveal from './Reveal'

const fields = [
  { id: 'name', label: 'Nom', type: 'text', placeholder: 'Votre nom', span: 1 },
  { id: 'email', label: 'E-mail', type: 'email', placeholder: 'vous@exemple.com', span: 1 },
  {
    id: 'message',
    label: 'Message',
    type: 'textarea',
    placeholder: 'Votre message',
    span: 2,
  },
] as const

export default function ContactForm() {
  return (
    <form
      className="contact-form grid gap-5 sm:grid-cols-2"
      onSubmit={(event) => event.preventDefault()}
    >
      {fields.map((field, index) => (
        <Reveal
          key={field.id}
          delay={index * 90}
          variant="scroll"
          className={field.span === 2 ? 'sm:col-span-2' : 'sm:col-span-1'}
        >
          <label htmlFor={field.id} className="form-field block">
            <span className="form-label">{field.label}</span>
            {field.type === 'textarea' ? (
              <textarea
                id={field.id}
                name={field.id}
                rows={5}
                className="form-control"
                placeholder={field.placeholder}
              />
            ) : (
              <input
                id={field.id}
                name={field.id}
                type={field.type}
                className="form-control"
                placeholder={field.placeholder}
              />
            )}
          </label>
        </Reveal>
      ))}
      <Reveal delay={fields.length * 90} className="sm:col-span-2">
        <button type="submit" className="btn-primary">
          Envoyer
        </button>
      </Reveal>
    </form>
  )
}