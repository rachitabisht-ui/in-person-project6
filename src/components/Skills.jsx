// Skills
// State it needs: none. The six skill cards are rendered from an array with .map(),
// instead of six copies of the same markup.

const skills = [
  { name: 'React', icon: '⚛️', category: 'Frontend Framework', level: 90 },
  { name: 'CSS3', icon: '🎨', category: 'Styling', level: 95 },
  { name: 'Responsive Design', icon: '📱', category: 'Design', level: 88 },
  { name: 'JavaScript', icon: '🚀', category: 'Programming', level: 85 },
  { name: 'Figma', icon: '🎯', category: 'Design Tools', level: 80 },
  { name: 'Node.js', icon: '🌐', category: 'Backend', level: 75 },
]

function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <h2>Skills & Technologies</h2>
        <div className="skills-grid">
          {skills.map(skill => (
            // key: a stable, unique value so React can track each card (not the array index)
            <div className="skill-card" key={skill.name}>
              <div className="skill-header">
                <span className="skill-icon">{skill.icon}</span>
                <h3 className="skill-name">{skill.name}</h3>
              </div>
              <div className="skill-category">{skill.category}</div>
              <div className="skill-level">
                {/* the bar's width comes from the data */}
                <div className="skill-progress" style={{ width: `${skill.level}%` }}></div>
              </div>
              <span className="skill-percentage">{skill.level}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
