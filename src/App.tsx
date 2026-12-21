import { useState, useEffect } from 'react'
import { Heart, MapPin, User, MessageCircle, Shield, LogIn, LogOut } from 'lucide-react'
import { getUser, login, logout, signup, handleAuthCallback } from '@netlify/identity'

const MOCK_PROFILES = [
  { id: 1, name: 'Amina', age: 26, county: 'Nairobi', bio: 'Love hiking Ngong Hills and good coffee. Looking for genuine connection.', distance: '2.3 km', interests: ['Hiking', 'Coffee', 'Travel'], photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' },
  { id: 2, name: 'Brian', age: 29, county: 'Kiambu', bio: 'Software engineer by day, football fan by night. Karibu!', distance: '5.1 km', interests: ['Football', 'Tech', 'Music'], photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400' },
  { id: 3, name: 'Faith', age: 24, county: 'Mombasa', bio: 'Beach lover, foodie, and church girl. Seeking someone kind.', distance: '12 km', interests: ['Beach', 'Food', 'Faith'], photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400' },
  { id: 4, name: 'David', age: 31, county: 'Nairobi', bio: 'Entrepreneur. Love Sheng and good vibes. Tuko pamoja!', distance: '1.8 km', interests: ['Business', 'Sheng', 'Travel'], photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400' },
]

function App() {
  const [user, setUser] = useState<any>(null)
  const [view, setView] = useState<'landing' | 'discover'>('landing')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [matches, setMatches] = useState<number[]>([])
  const [showAuth, setShowAuth] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    handleAuthCallback().then((result) => { if (result) setUser(result.user) })
    getUser().then(setUser)
  }, [])

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (authMode === 'signup') {
        await signup(email, password)
        setMessage('Check your email to confirm!')
      } else {
        const u = await login(email, password)
        setUser(u)
        setShowAuth(false)
        setView('discover')
      }
    } catch (err: any) {
      setMessage(err.message || 'Auth failed')
    }
  }

  const handleLogout = async () => {
    await logout()
    setUser(null)
    setView('landing')
  }

  const swipe = (liked: boolean) => {
    if (liked && currentIndex < MOCK_PROFILES.length) {
      setMatches([...matches, MOCK_PROFILES[currentIndex].id])
    }
    setCurrentIndex(i => i + 1)
  }

  const requestLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => alert(`Location captured: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}\nNearby matching would use this.`),
        () => alert('Location permission denied. Using county filters instead.')
      )
    }
  }

  return (
    <div>
      <header className="header">
        <div className="container nav">
          <div className="logo" onClick={() => setView('landing')} style={{cursor:'pointer'}}>
            <Heart fill="white" /> Kenya Mingle
          </div>
          <div>
            {user ? (
              <>
                <span style={{marginRight: '1rem'}}>{user.email}</span>
                <button className="btn" onClick={handleLogout}><LogOut size={16} /> Logout</button>
              </>
            ) : (
              <button className="btn" onClick={() => setShowAuth(true)}><LogIn size={16} /> Login / Sign Up</button>
            )}
          </div>
        </div>
      </header>

      {view === 'landing' && (
        <section className="hero">
          <div className="container">
            <h1>Karibu to Kenya Mingle</h1>
            <p>Location-based matchmaking for Kenyans. Connect with people nearby in Nairobi, Mombasa, Kisumu, Kiambu and more. Swipe, match, chat.</p>
            <button className="btn btn-secondary" onClick={() => user ? setView('discover') : setShowAuth(true)} style={{marginRight: '1rem'}}>
              {user ? 'Start Matching' : 'Join Now'}
            </button>
            <button className="btn" onClick={requestLocation}>Enable Location</button>
            <div className="grid" style={{marginTop: '3rem'}}>
              <div className="card" style={{padding: '1.5rem'}}><MapPin color="var(--kenya-green)" size={32} /><h3>Nearby Matches</h3><p>See people in your county or within a few km using GPS.</p></div>
              <div className="card" style={{padding: '1.5rem'}}><User color="var(--kenya-green)" size={32} /><h3>Rich Profiles</h3><p>Age, bio, interests, tribe, religion, lifestyle preferences.</p></div>
              <div className="card" style={{padding: '1.5rem'}}><MessageCircle color="var(--kenya-green)" size={32} /><h3>Chat When You Match</h3><p>Mutual likes unlock real conversations.</p></div>
              <div className="card" style={{padding: '1.5rem'}}><Shield color="var(--kenya-green)" size={32} /><h3>Safe & Local</h3><p>Report system, Kenyan counties, M-Pesa ready later.</p></div>
            </div>
          </div>
        </section>
      )}

      {view === 'discover' && user && (
        <div className="container" style={{padding: '2rem 0'}}>
          <h2 style={{textAlign:'center', marginBottom: '1rem'}}>People Nearby</h2>
          {currentIndex < MOCK_PROFILES.length ? (
            <div style={{maxWidth: 400, margin: '0 auto'}}>
              <div className="card profile-card">
                <img src={MOCK_PROFILES[currentIndex].photo} alt={MOCK_PROFILES[currentIndex].name} />
                <div className="profile-info">
                  <h3>{MOCK_PROFILES[currentIndex].name}, {MOCK_PROFILES[currentIndex].age}</h3>
                  <p>{MOCK_PROFILES[currentIndex].bio}</p>
                  <span className="distance">{MOCK_PROFILES[currentIndex].distance} • {MOCK_PROFILES[currentIndex].county}</span>
                  <div style={{marginTop: '0.5rem'}}>
                    {MOCK_PROFILES[currentIndex].interests.map(i => (
                      <span key={i} style={{background:'rgba(255,255,255,0.2)', padding:'0.25rem 0.5rem', borderRadius:4, marginRight:4, fontSize:12}}>{i}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="swipe-actions">
                <button className="swipe-btn pass" onClick={() => swipe(false)}>✕</button>
                <button className="swipe-btn like" onClick={() => swipe(true)}>♥</button>
              </div>
            </div>
          ) : (
            <div style={{textAlign:'center'}}>
              <h3>No more profiles nearby!</h3>
              <p>Check back later or expand your distance.</p>
              <button className="btn" onClick={() => setCurrentIndex(0)}>Reset Demo</button>
            </div>
          )}
          {matches.length > 0 && (
            <div style={{marginTop: '2rem', textAlign:'center'}}>
              <h3>Your Matches: {matches.length}</h3>
              <p>Chat feature coming soon. Matches stored locally for demo.</p>
            </div>
          )}
        </div>
      )}

      {showAuth && (
        <div className="modal-overlay" onClick={() => setShowAuth(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{authMode === 'login' ? 'Login' : 'Create Account'}</h2>
            <form onSubmit={handleAuth}>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
              </div>
              {message && <p style={{color: 'var(--kenya-red)', marginBottom: '1rem'}}>{message}</p>}
              <button className="btn" type="submit" style={{width:'100%'}}>{authMode === 'login' ? 'Login' : 'Sign Up'}</button>
            </form>
            <p style={{textAlign:'center', marginTop: '1rem'}}>
              {authMode === 'login' ? "No account? " : "Have account? "}
              <button style={{background:'none', border:'none', color:'var(--kenya-green)', cursor:'pointer'}} onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}>
                {authMode === 'login' ? 'Sign up' : 'Login'}
              </button>
            </p>
          </div>
        </div>
      )}

      <footer style={{marginTop:'auto', padding:'2rem', textAlign:'center', background:'#f0f0f0', color:'#666'}}>
        <p>Kenya Mingle • Location-based dating for Kenyans • Built with Netlify</p>
        <p style={{fontSize: '0.875rem'}}>Enable Identity in Netlify dashboard for full auth. This is an MVP demo with mock data.</p>
      </footer>
    </div>
  )
}

export default App
