import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import VideoModal from './VideoModal'

export default function Projects() {
  const [caseStudyProject, setCaseStudyProject] = useState(null)
  const [videoProject, setVideoProject] = useState(null)

  const openCaseStudy = useCallback((project) => {
    setVideoProject(null)
    setCaseStudyProject(project)
  }, [])

  const openVideo = useCallback((project) => {
    setCaseStudyProject(null)
    setVideoProject(project)
  }, [])

  const closeCaseStudy = useCallback(() => setCaseStudyProject(null), [])
  const closeVideo = useCallback(() => setVideoProject(null), [])

  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14 max-w-xl"
      >
        <p className="eyebrow mb-3">// selected work</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Things I've built
        </h2>
        <p className="mt-3 text-muted">
          A handful of real, working projects — click any card for the full case study,
          or watch a quick demo.
        </p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onOpen={openCaseStudy}
            onWatchDemo={openVideo}
          />
        ))}
      </div>

      <ProjectModal project={caseStudyProject} onClose={closeCaseStudy} onWatchDemo={openVideo} />
      <VideoModal project={videoProject} onClose={closeVideo} onOpenCaseStudy={openCaseStudy} />
    </section>
  )
}
