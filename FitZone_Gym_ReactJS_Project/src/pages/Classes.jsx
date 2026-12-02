import { classes } from '../data'
export default function Classes() {
  return <section className="inner-page section"><p className="eyebrow">TRAIN YOUR WAY</p><h1>Our <em>Classes</em></h1><p className="page-intro">Explore sessions designed to help you move better, feel stronger and reach your goals.</p><div className="card-grid">{classes.map(c=><article className="class-card" key={c.name}><img src={c.img} alt={c.name}/><div className="card-body"><small className="card-tag">{c.tag}</small><h3>{c.name}</h3><p>{c.desc}</p></div></article>)}</div></section>
}