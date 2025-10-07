"use client"

import { useTranslation } from '@/hooks/useTranslation'

interface VideoSectionProps {
  title?: string
  description?: string
}

interface VideoItem {
  src: string
  title: string
  description: string
  poster?: string
}

export function VideoSection({
  title,
  description
}: VideoSectionProps) {
  const { t } = useTranslation()

  // Use provided props or default to translations
  const sectionTitle = title || t('video.title')
  const sectionDescription = description || t('video.description')

  // Fire resistance demonstration videos
  const demonstrationVideos: VideoItem[] = [
    {
      src: "/videos/specially produced graphene added to polyester..mp4",
      title: t('video.demonstrations.graphene.title'),
      description: t('video.demonstrations.graphene.description')
    },
    {
      src: "/videos/fireproof coating application on cardboard boxes.mp4",
      title: t('video.demonstrations.cardboard.title'),
      description: t('video.demonstrations.cardboard.description')
    },
    {
      src: "/videos/payrotame Coating application on steel plate.mp4",
      title: t('video.demonstrations.steel.title'),
      description: t('video.demonstrations.steel.description')
    },
    {
      src: "/videos/fireproof coating application on steel sheet.mp4",
      title: t('video.demonstrations.aluminum.title'),
      description: t('video.demonstrations.aluminum.description')
    },
    {
      src: "/videos/pyrotame coating application on aluminium plate.mp4",
      title: t('video.demonstrations.aluminumAdvanced.title'),
      description: t('video.demonstrations.aluminumAdvanced.description')
    },
    {
      src: "/videos/pyrotame pvc surface application.mp4",
      title: t('video.demonstrations.pvc.title'),
      description: t('video.demonstrations.pvc.description')
    },
    {
      src: "/videos/Specially produced Graphene additive added to two-component Polyurethane.mp4",
      title: t('video.demonstrations.polyurethane.title'),
      description: t('video.demonstrations.polyurethane.description')
    }
  ]

  const VideoCard = ({ video }: { video: VideoItem }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      <video
        width="100%"
        height="400"
        controls
        preload="metadata"
        className="w-full bg-black"
        style={{ aspectRatio: '9/16' }}
      >
        <source src={video.src} type="video/mp4" />
        <p className="text-center text-gray-500 p-4">
          {t('video.browserNotSupported')}
        </p>
      </video>
      <div className="p-4">
        <h4 className="font-semibold text-gray-900 dark:text-white">{video.title}</h4>
        <p className="text-sm text-gray-600 dark:text-gray-300">{video.description}</p>
      </div>
    </div>
  )
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            {sectionTitle}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            {sectionDescription}
          </p>
        </div>

        {/* Fire Resistance Demonstrations */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8 text-center">
            🔥 {t('video.sections.demonstrations')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {demonstrationVideos.map((video, index) => (
              <VideoCard key={index} video={video} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}