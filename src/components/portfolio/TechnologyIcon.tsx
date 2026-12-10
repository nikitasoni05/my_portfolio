interface TechnologyIconProps {
  name: string
}

const iconDetails: Record<string, { label: string; className: string }> = {
  'React.js': { label: '⚛', className: 'react' },
  Angular: { label: 'A', className: 'angular' },
  TypeScript: { label: 'TS', className: 'typescript' },
  'JavaScript (ES6+)': { label: 'JS', className: 'javascript' },
  JavaScript: { label: 'JS', className: 'javascript' },
  'Next.js': { label: 'N', className: 'next' },
  'React Native': { label: 'RN', className: 'react' },
  HTML5: { label: '5', className: 'html' },
  CSS3: { label: '3', className: 'css' },
  'Tailwind CSS': { label: '≈', className: 'tailwind' },
  'REST APIs': { label: 'API', className: 'api' },
  'API integration': { label: '↔', className: 'api' },
  'API testing': { label: '✓', className: 'api' },
  'Node.js': { label: 'N', className: 'node' },
  'PHP (Laravel)': { label: 'PHP', className: 'php' },
  Postman: { label: 'P', className: 'postman' },
  Python: { label: 'Py', className: 'python' },
  Java: { label: 'J', className: 'java' },
  'C / C++': { label: 'C++', className: 'cpp' },
  SQL: { label: 'SQL', className: 'database' },
  MySQL: { label: 'my', className: 'database' },
  MongoDB: { label: 'M', className: 'mongo' },
  'SQL Server': { label: 'SQL', className: 'database' },
  Snowflake: { label: '❄', className: 'snowflake' },
  'Informatica IICS': { label: 'ETL', className: 'data' },
  Git: { label: 'git', className: 'git' },
  'VS Code': { label: '<>', className: 'vscode' },
  Pandas: { label: 'Pd', className: 'python' },
  NumPy: { label: 'Np', className: 'python' },
  Matplotlib: { label: 'M', className: 'data' },
  Seaborn: { label: 'S', className: 'data' },
  'Scikit-learn': { label: 'Sk', className: 'python' },
}

function TechnologyIcon({ name }: TechnologyIconProps) {
  const icon = iconDetails[name] ?? { label: name.slice(0, 2), className: 'default' }

  return (
    <span className={`technology-icon icon-${icon.className}`} aria-hidden="true">
      {icon.label}
    </span>
  )
}

export default TechnologyIcon
