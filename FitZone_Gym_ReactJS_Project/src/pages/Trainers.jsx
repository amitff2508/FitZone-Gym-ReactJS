import { trainers } from '../data'
export default function Trainers() {
  return <section className="inner-page section"><p className="eyebrow">MEET YOUR MOTIVATORS</p><h1>Expert <em>Trainers</em></h1><p className="page-intro">Our coaches are ready to guide, motivate and help you train with confidence.</p><div className="trainer-grid">{trainers.map(t=><article className="trainer-card" key={t.name}><img src={t.img} alt={t.name}/><div><h3>{t.name}</h3><p className="card-tag">{t.role}</p><small>{t.exp}</small></div></article>)}</div></section>
}