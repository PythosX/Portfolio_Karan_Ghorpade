'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Code, Cpu, Layers, Users } from 'lucide-react';

const Skills = () => {
  const skillsData = [
    {
      category: 'Core Coding Languages',
      icon: <Code className="h-5 w-5" />,
      skills: ['HTML', 'CSS', 'JavaScript', 'Python', 'TypeScript'],
      color: 'bg-blue-50 text-blue-600 border border-blue-200',
    },
    {
      category: 'Web & App Frameworks',
      icon: <Layers className="h-5 w-5" />,
      skills: [
        'React',
        'Next.js',
        'Tailwind CSS',
        'Vercel AI SDK',
        'Framer Motion',
        'Supabase',
      ],
      color: 'bg-emerald-50 text-emerald-600 border border-emerald-200',
    },
    {
      category: 'AI & Automation',
      icon: <Cpu className="h-5 w-5" />,
      skills: [
        'Gemini API',
        'AI Agents',
        'Multi-Agent Workflows',
        'Prompt Engineering',
        'Telegram Bot API',
        'GitHub API',
      ],
      color: 'bg-purple-50 text-purple-600 border border-purple-200',
    },
    {
      category: 'Soft Skills',
      icon: <Users className="h-5 w-5" />,
      skills: [
        'Problem-Solving',
        'Rapid Prototyping',
        'Hackathon Execution',
        'Adaptability',
        'Teamwork',
      ],
      color: 'bg-amber-50 text-amber-600 border border-amber-200',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] as const },
    },
  };

  return (
    <motion.div
      initial={{ scale: 0.98, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
      className="mx-auto w-full max-w-5xl rounded-4xl"
    >
      <Card className="w-full border-none px-0 pb-12 shadow-none">
        <CardHeader className="px-0 pb-1">
          <CardTitle className="text-primary px-0 text-4xl font-bold">
            Skills & Expertise
          </CardTitle>
        </CardHeader>

        <CardContent className="px-0">
          <motion.div
            className="space-y-8 px-0"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {skillsData.map((section, index) => (
              <motion.div
                key={index}
                className="space-y-3 px-0"
                variants={itemVariants}
              >
                <div className="flex items-center gap-2">
                  {section.icon}
                  <h3 className="text-accent-foreground text-lg font-semibold">
                    {section.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {section.skills.map((skill, idx) => (
                    <Badge
                      key={idx}
                      className={`border px-3 py-1.5 font-normal ${section.color}`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Skills;
