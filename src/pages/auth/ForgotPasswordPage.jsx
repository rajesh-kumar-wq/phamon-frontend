import { useState } from 'react'
export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)
  return (
    <form className="form" onSubmit={(e)=>{e.preventDefault();setSent(true)}}>
      <h2>Forgot Password</h2>
      {sent ? <p style={{color:'var(--success)'}}>Reset link sent to your email.</p> : <>
        <div className="form-group"><label>Email</label><input type="email" required/></div>
        <button className="btn primary block">Send Reset Link</button>
      </>}
    </form>
  )
}
