import type { ProjectTone } from '../../types/project'

interface ProjectArtworkProps {
  tone: ProjectTone
}

const ART_LABEL = 'ACADEMIC PROJECT · JAVA + MYSQL'

function LibraryArtwork() {
  return (
    <div className="project-art art-sunday" aria-hidden="true">
      <div className="sunday-ring ring-one" />
      <div className="sunday-ring ring-two" />
      <span className="sunday-small">{ART_LABEL}</span>
      <span className="sunday-title">
        Online<br />
        <i>library</i>
        <br />
        system.
      </span>
      <span className="sunday-cta">BOOKS · RECORDS · REPORTS</span>
      <div className="sunday-orb" />
    </div>
  )
}

function BillingArtwork() {
  return (
    <div className="project-art art-billing" aria-hidden="true">
      <div className="billing-orbit" />
      <span className="billing-label">{ART_LABEL}</span>
      <div className="billing-receipt">
        <span>BILL MANAGEMENT</span>
        <b>
          Payments<br />
          made clear.
        </b>
        <i>RECORDS · VALIDATION · REPORTS</i>
      </div>
      <span className="billing-mark">↗</span>
    </div>
  )
}

function ProjectArtwork({ tone }: ProjectArtworkProps) {
  if (tone === 'library') return <LibraryArtwork />
  if (tone === 'billing') return <BillingArtwork />
  return null // ✅ khali dabba nahi banega
}

export default ProjectArtwork