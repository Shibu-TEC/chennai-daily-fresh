import { usePageMeta, cleanText } from '../../hooks/usePageMeta'
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, FileText } from 'lucide-react'

export default function LegalPage() {
  const { slug } = useParams<{ slug: string }>()
  const [page, setPage] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  usePageMeta(
    page ? `${page.title} | Chennai Daily Fresh` : null,
    page ? (page.meta_description || cleanText(page.content || '')) : undefined,
    `/legal/${slug}`,
  )

  useEffect(() => {
    setLoading(true)
    fetch(`/api/settings/legal-pages/public/${slug}`)
      .then(r => {
        if (!r.ok) { setNotFound(true); return null }
        return r.json()
      })
      .then(d => { if (d) setPage(d) })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (notFound || !page) return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <FileText className="w-16 h-16 text-gray-200 mx-auto mb-4" />
      <h1 className="text-2xl font-bold text-gray-900">Page Not Found</h1>
      <p className="text-gray-500 mt-2">This legal page doesn't exist.</p>
      <Link to="/" className="mt-6 inline-block px-6 py-3 bg-brand-500 text-white font-semibold rounded-xl hover:bg-brand-600">
        Back to Home
      </Link>
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-24">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-600 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">{page.title}</h1>
      {page.updated_at && (
        <p className="text-xs text-gray-400 mb-6">
          Last updated: {new Date(page.updated_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      )}
      <div
        className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
        style={{ lineHeight: 1.8 }}
        dangerouslySetInnerHTML={{ __html: page.content }}
      />
    </div>
  )
}
