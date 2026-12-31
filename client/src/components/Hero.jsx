import Stack from './Stack.jsx'
import { profile, socials } from '../data/portfolio.js'
import SocialIcon from './SocialIcon.jsx'
import { useTilt } from './useTilt.js'

export default function Hero() {
  const tilt = useTilt(5)
  const [first, ...last] = profile.name.split(' ')
  return (
    <section className="intro" id="home">
      <div className="intro__copy">
        <p className="kicker">Full-stack developer</p>
        <h1>{first}<br /><span>{last.join(' ')}</span></h1>
        <p className="intro__summary">{profile.tagline}</p>
        <div className="actions">
          <a href="#projects" className="btn">View projects <span aria-hidden="true">↗</span></a>
          <a href={profile.resumeUrl} className="btn btn--ghost" download>
            Résumé
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>
          </a>
        </div>
        <div className="networks">
          {socials.map(s => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}><SocialIcon name={s.icon} size={21}/></a>)}
          <span>{profile.location}</span>
        </div>
      </div>
      <div className="portrait" {...tilt.bind}>
        <figure ref={tilt.ref}>
          <img src={profile.avatar} width="800" height="999" alt={profile.name} />
          <figcaption>Open to work</figcaption>
        </figure>
        <Stack />
      </div>
    </section>
  )
}

