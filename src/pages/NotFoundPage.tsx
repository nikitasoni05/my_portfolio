import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="not-found-page section-wrap flex min-h-[65vh] flex-col items-start justify-center py-20">
      <span className="eyebrow">404 · THIS PAGE WANDERED OFF</span>
      <h1 className="mt-[22px] font-serif text-[clamp(58px,7vw,86px)] font-medium leading-[0.95] tracking-[-0.065em] max-[640px]:text-[clamp(60px,15vw,85px)]">Nothing to<br /><em>see here.</em></h1>
      <Link className="text-link" to="/">Back to the homepage <span aria-hidden="true">→</span></Link>
    </section>
  )
}

export default NotFoundPage
