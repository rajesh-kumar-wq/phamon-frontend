import { useEffect, useState } from 'react'
import StatusBadge from '../../components/common/StatusBadge.jsx'
import { getKYC, submitKYC } from '../../api/vendorApi.js'

export default function VendorKYCPage() {
  const [status, setStatus] = useState('PENDING')
  const [form, setForm] = useState({
    business_name: '',
    phone: '',
    mobile_money_number: '',
    national_id_document: null,
    business_registration_document: null,
  })
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    getKYC()
      .then((res) => {
        const vendor = res.data?.vendor
        if (!vendor) return
        setStatus(vendor.kyc_status || vendor.status || 'PENDING')
        setForm((prev) => ({
          ...prev,
          business_name: vendor.business_name || '',
          phone: vendor.phone || '',
          mobile_money_number: vendor.mobile_money_number || '',
        }))
      })
      .catch(() => {})
  }, [])

  const change = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErr('')
    setSuccess('')
  }

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    setSuccess('')

    if (!form.business_name.trim()) {
      setErr('Business name is required.')
      return
    }

    if (!form.mobile_money_number.trim()) {
      setErr('Mobile Money number is required.')
      return
    }

    const payload = new FormData()
    payload.append('business_name', form.business_name)
    payload.append('phone', form.phone)
    payload.append('mobile_money_number', form.mobile_money_number)

    if (form.national_id_document) {
      payload.append('national_id_document', form.national_id_document)
    }

    if (form.business_registration_document) {
      payload.append('business_registration_document', form.business_registration_document)
    }

    try {
      setLoading(true)
      const response = await submitKYC(payload)
      const vendor = response.data?.vendor
      setStatus(vendor?.kyc_status || vendor?.status || 'SUBMITTED')
      setSuccess('KYC submitted successfully. Admin will review it.')
    } catch (error) {
      setErr(error.response?.data?.detail || 'KYC submission failed. Check backend server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h2>Vendor KYC</h2>
      <p>Status: <StatusBadge status={status} /></p>

      {err && <div className="error">{err}</div>}
      {success && <div className="success">{success}</div>}

      <div className="form-group">
        <label>Business Name</label>
        <input
          value={form.business_name}
          onChange={(e) => change('business_name', e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Phone</label>
        <input
          value={form.phone}
          onChange={(e) => change('phone', e.target.value)}
          placeholder="0772 000 000"
        />
      </div>

      <div className="form-group">
        <label>National ID Upload</label>
        <input
          type="file"
          onChange={(e) => change('national_id_document', e.target.files?.[0] || null)}
        />
      </div>

      <div className="form-group">
        <label>Business Registration Upload</label>
        <input
          type="file"
          onChange={(e) => change('business_registration_document', e.target.files?.[0] || null)}
        />
      </div>

      <div className="form-group">
        <label>Mobile Money Number</label>
        <input
          value={form.mobile_money_number}
          onChange={(e) => change('mobile_money_number', e.target.value)}
          placeholder="0772 000 000"
          required
        />
      </div>

      <button className="btn primary block" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit KYC'}
      </button>

      {status === 'REJECTED' && (
        <div className="error">Admin rejected your KYC. Please upload clear documents again.</div>
      )}
    </form>
  )
}
