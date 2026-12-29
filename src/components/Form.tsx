import { useState, type FormEvent, type ReactNode } from 'react'
import { company } from '../data/site'

// Both forms go to Netlify under their original names ("contact" and
// "application") with their original fields, so submissions keep landing in the
// same place.
export function Field({
  name,
  label,
  hint,
  type = 'text',
  required,
  rows,
  autoComplete,
  id,
}: {
  name: string
  label: string
  hint?: string
  type?: string
  required?: boolean
  rows?: number
  autoComplete?: string
  id: string
}) {
  const props = { id, name, required, autoComplete, 'aria-describedby': hint ? `${id}-h` : undefined }
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} {!required && <span className="hint">(optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-h`} className="-mt-1 mb-2 text-base">
          {hint}
        </p>
      )}
      {rows ? <textarea {...props} rows={rows} /> : <input {...props} type={type} />}
    </div>
  )
}

export function SiteForm({
  name,
  multipart,
  button,
  thanks,
  children,
}: {
  name: 'contact' | 'application'
  multipart?: boolean
  button: string
  thanks: string
  children: ReactNode
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [who, setWho] = useState('')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    data.set('form-name', name)
    const file = data.get('resume')
    if (file instanceof File && !file.size) data.delete('resume')
    setState('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        ...(multipart
          ? { body: data }
          : {
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
            }),
      })
      if (!res.ok) throw new Error()
      setWho(
        String(data.get('name') ?? '')
          .trim()
          .split(/\s+/)[0],
      )
      setState('sent')
    } catch {
      setState('error')
    }
  }

  if (state === 'sent')
    return (
      <div role="status" tabIndex={-1} ref={(n) => n?.focus()} className="outline-none">
        <p className="display h-lg">Got it{who ? `, ${who}` : ''}.</p>
        <p className="lede mt-5 max-w-[30rem]">{thanks}</p>
      </div>
    )

  return (
    <form
      name={name}
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      encType={multipart ? 'multipart/form-data' : undefined}
      onSubmit={submit}
      className="grid gap-6"
    >
      <input type="hidden" name="form-name" value={name} />
      <p className="hidden">
        <label>
          Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      {children}
      {state === 'error' && (
        <p role="alert" className="rounded-2xl bg-[var(--ink)] p-4 font-semibold text-white">
          That didn’t go through. Try once more, or call us at{' '}
          <a href={company.phoneHref} className="underline">
            {company.phone}
          </a>
          .
        </p>
      )}
      <button type="submit" className="btn btn-red justify-self-start" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : button}
      </button>
    </form>
  )
}
