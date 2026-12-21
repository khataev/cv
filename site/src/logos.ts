import { readdirSync } from 'node:fs';

const files = new Set(readdirSync('public/tech'));

// Iconify collections; the remaining marks come from the projects themselves.
export const logos: Record<string, string> = {
  'Ruby on Rails': 'rubyonrails', TypeScript: 'typescript-icon', React: 'react',
  'React Native': 'react', PostgreSQL: 'postgresql', MySQL: 'mysql-icon',
  Sidekiq: 'sidekiq-icon', RabbitMQ: 'rabbitmq-icon', Docker: 'docker-icon',
  AWS: 'aws', 'GitLab CI/CD': 'gitlab-icon', Python: 'python',
  Trailblazer: 'trailblazer', 'Drone CI': 'drone-icon', 'C#': 'csharp',
  WPF: 'wpf', SQL: 'sql', 'микросервисная архитектура': 'microservices',
  XAML: 'xaml', Oracle: 'oracle', 'PL/SQL': 'plsql', 'CruiseControl.NET': 'cruise.png',
};

export function logoSrc(name: string) {
  const file = logos[name];
  if (!file) throw new Error(`Не задан логотип для навыка «${name}»`);
  const filename = file.endsWith('.png') ? file : `${file}.svg`;
  if (!files.has(filename)) throw new Error(`Не найден логотип для «${name}»: public/tech/${filename}`);
  return `${import.meta.env.BASE_URL}tech/${filename}`;
}
