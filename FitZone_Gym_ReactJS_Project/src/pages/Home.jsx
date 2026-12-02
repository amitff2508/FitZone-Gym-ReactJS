import { Link } from 'react-router-dom'
import { classes } from '../data'
export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-content"><p className="eyebrow">WELCOME TO FITZONE</p><h1>Your Fitness.<br/><em>Our Priority.</em></h1><p className="hero-copy">Get stronger, healthier and happier with expert coaching, modern equipment and a community that keeps you moving.</p><div className="actions"><Link className="btn" to="/contact">Join Membership <span>→</span></Link><Link className="btn btn-outline" to="/classes">Explore Classes</Link></div><div className="hero-stats"><div><b>10+</b><small>Years of fitness</small></div><div><b>20+</b><small>Expert trainers</small></div><div><b>1.5K+</b><small>Happy members</small></div></div></div>
      <div className="hero-image" role="img" aria-label="Athlete training in a gym" />
    </section>
    <section className="benefits section"><div className="benefit"><span>🏋️</span><div><b>Expert Trainers</b><small>Learn from the best</small></div></div><div className="benefit"><span>❤️</span><div><b>Healthy Lifestyle</b><small>Live a better life</small></div></div><div className="benefit"><span>🏆</span><div><b>Modern Equipment</b><small>Train with confidence</small></div></div><div className="benefit"><span>🤝</span><div><b>Supportive Community</b><small>Achieve together</small></div></div></section>
    <section className="section"><div className="section-heading"><div><p className="eyebrow">FIND YOUR WORKOUT</p><h2>Our <em>Classes</em></h2><p>Choose a workout that matches your goals.</p></div><Link className="text-link" to="/classes">View all classes →</Link></div><div className="card-grid">{classes.slice(0,3).map(c=><article className="class-card" key={c.name}><img src={c.img} alt={c.name}/><div className="card-body"><small className="card-tag">{c.tag}</small><h3>{c.name}</h3><p>{c.desc}</p><Link to="/classes" className="text-link">Learn more →</Link></div></article>)}</div></section>
    <section className="join-banner"><div><p className="eyebrow">YOUR JOURNEY STARTS HERE</p><h2>Don't wish for it.<br/><em>Work for it.</em></h2><p>Take the first step towards a stronger, healthier you.</p></div><Link to="/contact" className="btn">Start Today →</Link></section>
  </>
}