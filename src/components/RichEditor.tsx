import { useState, useEffect } from 'react'

let ReactQuill: any = null

// Sanitize quill HTML output to prevent javascript: links and XSS
function sanitizeHtml(html: string) {
  if (!html) return html
  // Remove javascript: and data: URLs from href attributes
  return html.replace(/href\s*=\s*["']\s*(javascript|data|vbscript):/gi, 'href="about:blank" data-blocked="')
}

interface RichEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function RichEditor({ value, onChange, placeholder = 'Write description...' }: RichEditorProps) {
  const [loaded, setLoaded] = useState(!!ReactQuill)

  useEffect(() => {
    if (!ReactQuill) {
      import('react-quill').then((mod: any) => {
        ReactQuill = mod.default
        // Load CSS
        import('react-quill/dist/quill.snow.css' as any)
        setLoaded(true)
      })
    }
  }, [])

  if (!loaded || !ReactQuill) {
    return (
      <textarea
        value={value || ''}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none"
      />
    )
  }

  const MODULES = {
    toolbar: [
      [{ header: [2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ align: [] }],
      ['link'],
      ['clean'],
    ],
  }

  const handleChange = (html: string) => {
    onChange(sanitizeHtml(html))
  }

  return (
    <div className="rich-editor-wrapper">
      <ReactQuill
        theme="snow"
        value={value || ''}
        onChange={handleChange}
        modules={MODULES}
        placeholder={placeholder}
      />
    </div>
  )
}
