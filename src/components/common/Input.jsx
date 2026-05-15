export default function Input({ label, hint, ...rest }) {
  return (
    <div className="form-group">
      {label && <label>{label}</label>}
      <input className="input" {...rest} />
      {hint && <div className="form-help">{hint}</div>}
    </div>
  )
}
