import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project, index = 0 }) => {
  const videoRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const hasPreviewVideo = Boolean(project.previewVideo) && !videoFailed;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasPreviewVideo) return undefined;

    if (hovered) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise?.catch) {
        playPromise.catch(() => {});
      }
    } else {
      video.pause();
      video.currentTime = 0;
    }

    return undefined;
  }, [hovered, hasPreviewVideo]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.015, y: -4 }}
      className="group h-full"
    >
      <Link
        to={`/project/${project.id}`}
        className="flex h-full flex-col overflow-hidden rounded-[26px] bg-[#fffdf8] shadow-[0_4px_24px_rgba(16,44,28,0.04)] border border-[#102c1c]/8 transition-shadow duration-500 hover:shadow-[0_16px_40px_rgba(16,44,28,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b3e]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="relative w-full shrink-0 aspect-[1616/568] overflow-hidden bg-[#102c1c]">
          <img
            src={project.coverImage}
            alt={`${project.name} - ${project.projectType} in ${project.location}`}
            loading="lazy"
            className="block h-full w-full object-contain object-center"
          />

          {hasPreviewVideo && (
            <video
              ref={videoRef}
              src={project.previewVideo}
              muted
              loop
              playsInline
              preload="metadata"
              poster={project.coverImage}
              onCanPlay={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
              className={`absolute inset-0 h-full w-full object-contain object-center transition-opacity duration-500 pointer-events-none ${
                hovered && videoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {hasPreviewVideo && (
            <span className="absolute bottom-4 left-4 hidden items-center gap-2 rounded-full border border-white/25 bg-black/40 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-opacity duration-300 md:flex">
              <Play size={10} fill="currentColor" />
              {hovered ? 'Site footage' : 'Hover to preview'}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1d6b3e]">
              <span>{project.location}</span>
              <span className="h-1 w-1 rounded-full bg-[#1d6b3e]/40" />
              <span>{project.projectType}</span>
            </div>

            <h3 className="font-display text-3xl font-light tracking-[-0.04em] text-[#102c1c] sm:text-4xl">
              {project.name}
            </h3>

            <p className="mt-3 text-sm leading-6 text-[#5c6860] line-clamp-2">
              {project.shortDescription}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#102c1c]/10 pt-4">
            <span className="text-sm font-semibold text-[#102c1c] group-hover:text-[#1d6b3e] transition-colors">
              Explore Project
            </span>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-[#102c1c]/15 text-[#102c1c] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#1d6b3e] group-hover:bg-[#1d6b3e] group-hover:text-white">
              <ArrowUpRight size={17} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;
