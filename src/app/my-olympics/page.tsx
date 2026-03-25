export default function MembersArea() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, sans-serif',
      gap: 16,
      background: '#f5f5f5',
    }}>
      <svg width="104" height="48" viewBox="0 0 104 48" fill="none" aria-label="Olympic rings">
        <circle cx="11" cy="24" r="9" stroke="#0085C7" strokeWidth="3"/>
        <circle cx="31" cy="24" r="9" stroke="#F4C300" strokeWidth="3"/>
        <circle cx="51" cy="24" r="9" stroke="#000" strokeWidth="3"/>
        <circle cx="71" cy="24" r="9" stroke="#009F6B" strokeWidth="3"/>
        <circle cx="91" cy="24" r="9" stroke="#DF0024" strokeWidth="3"/>
      </svg>
      <h1 style={{ fontSize: 28, fontWeight: 700, color: '#0d0d10' }}>Welcome to your Members Area</h1>
      <p style={{ color: '#454548', fontSize: 16 }}>You are signed in successfully.</p>
      <a href="/auth" style={{ marginTop: 8, color: '#0078d0', fontWeight: 700, fontSize: 14 }}>
        ← Back to sign in
      </a>
    </div>
  )
}
