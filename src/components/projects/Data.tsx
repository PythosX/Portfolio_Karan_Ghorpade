import { Separator } from '@/components/ui/separator';
import { FEATURED_PROJECTS } from '@/data/karan';
import { ChevronRight, Link } from 'lucide-react';

interface ProjectProps {
  title: string;
}

const ProjectContent = ({ project }: { project: ProjectProps }) => {
  const projectData = FEATURED_PROJECTS.find((p) => p.title === project.title);
  if (!projectData) return null;

  return (
    <div className="space-y-10">
      <div className="rounded-3xl bg-[#F5F5F7] p-8 dark:bg-[#1D1D1F]">
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-sm text-neutral-500">
            <span>{projectData.year}</span>
            <span>•</span>
            <span>{projectData.category}</span>
          </div>

          <p className="font-sans text-base leading-relaxed text-neutral-800 md:text-lg dark:text-neutral-200">
            {projectData.description}
          </p>

          <div className="pt-4">
            <h3 className="mb-3 text-sm tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {projectData.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="rounded-full bg-neutral-200 px-3 py-1 text-sm text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 px-6">
          <h3 className="text-sm tracking-wide text-neutral-500 dark:text-neutral-400">
            Links
          </h3>
          <Link className="text-muted-foreground w-4" />
        </div>
        <Separator className="my-4" />
        <div className="space-y-3">
          <a
            href={projectData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-xl bg-[#F5F5F7] p-4 transition-colors hover:bg-[#E5E5E7] dark:bg-neutral-800 dark:hover:bg-neutral-700"
          >
            <span className="font-light">GitHub Repository</span>
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          {projectData.liveUrl && (
            <a
              href={projectData.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl bg-[#F5F5F7] p-4 transition-colors hover:bg-[#E5E5E7] dark:bg-neutral-800 dark:hover:bg-neutral-700"
            >
              <span className="font-light">Live Website</span>
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export const data = FEATURED_PROJECTS.map((proj) => ({
  category: proj.category,
  title: proj.title,
  src: '/profile.png',
  content: <ProjectContent project={{ title: proj.title }} />,
}));
