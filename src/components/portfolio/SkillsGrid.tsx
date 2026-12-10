import { skillGroups } from '../../data/skills'
import TechnologyIcon from './TechnologyIcon'

function SkillsGrid() {
  return (
    <div className="skills-grid grid grid-cols-2 gap-4 max-[640px]:grid-cols-1">
      {skillGroups.map((group, index) => (
        <article className={`skill-group skill-group-${index + 1} relative min-h-[235px] overflow-hidden rounded-[17px] border border-violet-300/15 bg-[linear-gradient(145deg,#171a32,#101326_72%)] p-[27px_28px] shadow-[inset_0_1px_#ffffff0a,0_12px_35px_#00000020] transition duration-200 hover:-translate-y-1 hover:border-violet-300/50 hover:shadow-[inset_0_1px_#ffffff14,0_18px_45px_#00000045] max-[640px]:min-h-0 max-[640px]:p-5`} key={group.title}>
          <div className="skill-group-top">
            <span className="skill-group-index">0{index + 1} / SKILLS</span>
            <span className="skill-group-icon" aria-hidden="true">
              {['✳', '</>', '↗', '⌘', '✦'][index]}
            </span>
          </div>
          <h3>{group.title}</h3>
          <div className="skill-chip-grid">
            {group.skills.map((skill) => (
              <span className="skill-chip" key={skill}>
                <TechnologyIcon name={skill} />
                <span>{skill}</span>
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}

export default SkillsGrid
