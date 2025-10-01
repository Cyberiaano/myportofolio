import  { type FC } from "react";

interface ProjectProps {
    title: string;
    photo?: string;
    description: string;
    tags: { label: string; colorClass: string }[];
}

const Project: FC<ProjectProps> = ({ title, description, tags, photo }) => {
    return (
    <>
        {/* Project Section */}
        <div className="">
        <div className="grid grid-cols-2 gap-4">
            {/* Colonne image + titre */}
            <div className="col-span-1">
            <h3 className="text-lg font-semibold text-black mb-2">{title}</h3>
            {photo && (
                <img
                src={photo}
                alt={title}
                className="w-full h-auto object-cover object-center transition-transform duration-300 ease-in-out hover:scale-105 rounded-lg"
                />
            )}
            </div>

            {/* Colonne description */}
            <div className="col-span-1 flex items-center">
            <p className="text-gray-300 mb-3">{description}</p>
            </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
            {tags.map((tag, idx) => (
            <span
                key={idx}
                className={`bg-[#1f2b45] ${tag.colorClass} text-xs px-3 py-1 rounded-full`}
            >
                {tag.label}
            </span>
            ))}
        </div>
        </div>

    </>
    );
}
export default Project;