import type { FC } from 'react';
interface experienceProps {
  period: string;
  title: string;
  description: string;
  tasks: string[];
  tags: { label: string; colorClass: string }[];
}

const Experience: FC<experienceProps> = ({ period, title, description, tasks, tags }) => {
  return (
    <>
      {/* Left column (date) */}
      <div className="text-gray-400 text-sm w-32 flex-shrink-0 ">{period}</div>

      {/* Right column (content) */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-gray-300 mb-3">{description}</p>
        <ul className="list-disc list-inside text-gray-400 space-y-1">
          {tasks.map((task, idx) => (
            <li key={idx}>{task}</li>
          ))}
        </ul>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {tags.map((tag, idx) => (
            <span key={idx} className={`bg-[#1f2b45] ${tag.colorClass} text-xs px-3 py-1 rounded-full`}>
              {tag.label}
            </span>
          ))}
        </div>
      </div>
</>
  );
};

export default Experience;
