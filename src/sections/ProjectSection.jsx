import ProjectCard from '../components/ui/ProjectCard'
import lockad from '../assets/projects/lockad.png'
import nsync from '../assets/projects/nsync.png'

export const ProjectSection = () =>
{
    const projects = [
        {
            title: 'Lock-Ad-v3',
            description: 'A cautious navigation platform for the Philippines that overlays walking routes with safety-related context such as street lighting, public infrastructure, weather risks, and incident reports. (Work in Progress)',
            githubHref: 'https://github.com/ur1el0/Lock-Ad-v3.git',
            onViewImage: () => window.open(lockad, '_blank'),
            techStack: ['React', 'Vite', 'Python', 'Django', 'Leaflet', 'OpenRouteService'],
            year: '2025 - Present',
        },
        {
            title: 'Gridy',
            description: 'An enterprise-grade Barangay Information and Service Management System modernizing local government operations with document request queuing, real-time push notifications, and issue reporting.',
            githubHref: 'https://github.com/ur1el0/Gridy.git',
            liveHref: 'https://gridy-nine.vercel.app',
            techStack: ['React', 'Vite', 'Python', 'Django', 'Flutter', 'PostgreSQL', 'Docker', 'Redis'],
            year: '2026',
        },
        {
            title: 'Scrib',
            description: 'A real-time multiplayer Boggle-style word game and solver featuring an optimized Trie & DFS engine, evaluating 16-cube matrices against a 170,000-word dictionary with Django Channels WebSockets.',
            githubHref: 'https://github.com/ur1el0/Scribbage.git',
            liveHref: 'https://scrib-ni-roosc.vercel.app',
            techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Python', 'Django', 'WebSockets'],
            year: '2026',
        },
        {
            title: 'Paldo',
            description: 'Paldo is a full-stack scholarship application system that connects students and local government scholarship providers.',
            githubHref: 'https://github.com/pak-pow/OpenIT_Capstone.git',
            liveHref: 'http://paldos.vercel.app',
            techStack: ['React', 'Vite', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Docker'],
            year: '2026',
        },
        {
            title: 'NSync',
            description: 'A gamified personal knowledge and memory app built with a Django backend and Kotlin Android app. It helps users capture notes, create review cards, complete quiz-style sessions, and track mastery with XP, levels, streaks, and accuracy.',
            githubHref: 'https://github.com/ur1el0/NSync.git',
            onViewImage: () => window.open(nsync, '_blank'),
            techStack: ['Kotlin', 'Android SDK', 'Python', 'Django', 'SQLite'],
            year: '2026',
        },
        {
            title: 'Com',
            description: 'A student productivity web application and dashboard tracker built with React and Supabase, featuring assignment tracking, notes, calendar, and AI-enabled study tools. (Work in Progress)',
            githubHref: 'https://github.com/ur1el0/Com.git',
            techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
            year: '2026',
        },
    ]

    return (
        <section className="mt-30 pb-20 px-4 max-w-6xl border-t mx-auto border-(--border) pt-10" id="projects">
            <h2 className="mb-10 text-center text-4xl font-bold text-(--text)">Featured Projects</h2>
            <div className="grid gap-10 md:grid-cols-2">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.title}
                        title={project.title}
                        description={project.description}
                        githubHref={project.githubHref}
                        liveHref={project.liveHref}
                        onViewImage={project.onViewImage}
                        techStack={project.techStack}
                        year={project.year}
                    />
                ))}
            </div>
        </section>
    );
}
