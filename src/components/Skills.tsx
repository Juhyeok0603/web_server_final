import { Code2, Palette, Database, Wrench } from 'lucide-react';

const skillCategories = [
  {
    icon: Code2,
    title: 'Frontend',
    color: 'red',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'JavaScript']
  },
  {
    icon: Palette,
    title: 'Design',
    color: 'green',
    skills: ['Figma', 'UI/UX Design', 'Responsive Design', 'Animation']
  },
  {
    icon: Database,
    title: 'Backend',
    color: 'yellow',
    skills: ['Node.js', 'Express', 'MongoDB', 'REST API', 'PostgreSQL']
  },
  {
    icon: Wrench,
    title: 'Tools',
    color: 'blue',
    skills: ['Git', 'VS Code', 'npm/yarn', 'Webpack', 'Docker']
  }
];

const colorClasses = {
  red: {
    bg: 'bg-red-600/10',
    border: 'border-red-500/30',
    text: 'text-red-400',
    hover: 'hover:border-red-500/70',
    glow: 'hover:shadow-red-500/20'
  },
  green: {
    bg: 'bg-green-600/10',
    border: 'border-green-500/30',
    text: 'text-green-400',
    hover: 'hover:border-green-500/70',
    glow: 'hover:shadow-green-500/20'
  },
  yellow: {
    bg: 'bg-yellow-600/10',
    border: 'border-yellow-500/30',
    text: 'text-yellow-400',
    hover: 'hover:border-yellow-500/70',
    glow: 'hover:shadow-yellow-500/20'
  },
  blue: {
    bg: 'bg-blue-600/10',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
    hover: 'hover:border-blue-500/70',
    glow: 'hover:shadow-blue-500/20'
  }
};

export function Skills() {
  return (
    <section id="skills" className="min-h-screen h-screen flex items-center justify-center px-4 snap-start snap-always">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-yellow-400">Skills</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-green-500 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => {
            const colors = colorClasses[category.color as keyof typeof colorClasses];
            const Icon = category.icon;
            
            return (
              <div
                key={index}
                className={`${colors.bg} ${colors.border} backdrop-blur-sm rounded-2xl p-6 border ${colors.hover} ${colors.glow} hover:shadow-xl transition-all duration-300 hover:scale-105`}
              >
                <div className={`${colors.bg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={colors.text} size={24} />
                </div>
                
                <h3 className={`mb-4 ${colors.text}`}>{category.title}</h3>
                
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-gray-300 text-sm flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${colors.text.replace('text-', 'bg-')}`}></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}