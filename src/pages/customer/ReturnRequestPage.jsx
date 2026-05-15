import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { requestReturn } from '../../api/orderApi.js'

export default function ReturnRequestPage() {
  const { id } = useParams()
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const [form, setForm] = useState({ reason: 'Wrong item', comment: '' })

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    setLoading(true)

    try {
      await requestReturn(id, form)
      setSubmitted(true)
    } catch (error) {
      setErr(error.response?.data?.detail || 'Return request failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container section">
      <form className="form" onSubmit={submit}>
        <h2>Return Request — {id}</h2>
        {err && <div className="error">{err}</div>}
        {submitted ? (
          <p style={{ color: 'var(--success)' }}>Return request submitted. Status: PENDING</p>
        ) : (
          <>
            <div className="form-group">
              <label>Reason</label>
              <select value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })}>
                <option>Wrong item</option>
                <option>Damaged</option>
                <option>Not as described</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Comment</label>
              <textarea value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} />
            </div>
            <button className="btn primary block" disabled={loading}>{loading ? 'Submitting...' : 'Submit Request'}</button>
          </>
        )}
      </form>
    </div>
  )
}
