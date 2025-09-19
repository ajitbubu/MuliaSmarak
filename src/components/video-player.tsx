"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, X, Calendar, Clock, ExternalLink, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react'

interface Video {
  id: number
  title: string
  description: string
  date: string
  duration: string
  thumbnail: string
  url: string
  embedUrl?: string
  category?: string
}

interface VideoPlayerProps {
  videos: Video[]
  layout?: 'grid' | 'list'
}

export default function VideoPlayer({ videos, layout = 'grid' }: VideoPlayerProps) {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const openVideoModal = (video: Video) => {
    setSelectedVideo(video)
    setIsPlaying(true)
  }

  const closeVideoModal = () => {
    setSelectedVideo(null)
    setIsPlaying(false)
  }

  const getEmbedUrl = (url: string) => {
    // Convert YouTube URLs to embed format
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0]
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0]
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`
    }
    // Convert Vimeo URLs to embed format
    if (url.includes('vimeo.com/')) {
      const videoId = url.split('vimeo.com/')[1]?.split('?')[0]
      return `https://player.vimeo.com/video/${videoId}?autoplay=1`
    }
    return url
  }

  const VideoCard = ({ video, index }: { video: Video; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group cursor-pointer ${
        layout === 'list' 
          ? 'flex gap-4 bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300' 
          : 'bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300'
      }`}
      onClick={() => openVideoModal(video)}
    >
      <div className={`relative ${layout === 'list' ? 'w-64 flex-shrink-0' : ''}`}>
        <div className={`relative overflow-hidden ${layout === 'list' ? 'aspect-video' : 'aspect-video'}`}>
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-white/90 backdrop-blur-sm rounded-full p-4 hover:bg-white transition-colors"
            >
              <Play className="w-8 h-8 text-primary-600 ml-1" />
            </motion.div>
          </div>

          {/* Duration Badge */}
          <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-sm font-medium">
            {video.duration}
          </div>

          {/* Category Badge */}
          {video.category && (
            <div className="absolute top-3 left-3 bg-primary-600 text-white px-2 py-1 rounded text-xs font-medium">
              {video.category}
            </div>
          )}
        </div>
      </div>

      <div className={`p-6 ${layout === 'list' ? 'flex-1' : ''}`}>
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {new Date(video.date).toLocaleDateString()}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {video.duration}
          </div>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
          {video.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{video.description}</p>
        
        <div className="flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm"
          >
            <Play className="w-4 h-4 mr-1" />
            Watch Video
          </motion.button>
          
          {video.url !== '#' && (
            <motion.a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center text-gray-500 hover:text-gray-700 text-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="w-4 h-4 mr-1" />
              External Link
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  )

  return (
    <>
      {/* Video Grid/List */}
      <div className={
        layout === 'grid' 
          ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6'
          : 'space-y-6'
      }>
        {videos.map((video, index) => (
          <VideoCard key={video.id} video={video} index={index} />
        ))}
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeVideoModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-4xl bg-white rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeVideoModal}
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Video Player */}
              <div className="relative aspect-video bg-black">
                {isPlaying && selectedVideo.url !== '#' ? (
                  <iframe
                    src={getEmbedUrl(selectedVideo.url)}
                    title={selectedVideo.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="relative w-full h-full flex items-center justify-center">
                    <img
                      src={selectedVideo.thumbnail}
                      alt={selectedVideo.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsPlaying(true)}
                        className="bg-white/90 backdrop-blur-sm rounded-full p-6 hover:bg-white transition-colors"
                      >
                        <Play className="w-12 h-12 text-primary-600 ml-1" />
                      </motion.button>
                    </div>
                  </div>
                )}
              </div>

              {/* Video Info */}
              <div className="p-6 bg-white">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedVideo.title}</h3>
                    <p className="text-gray-600 mb-3">{selectedVideo.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(selectedVideo.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {selectedVideo.duration}
                      </div>
                      {selectedVideo.category && (
                        <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-xs font-medium">
                          {selectedVideo.category}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {selectedVideo.url !== '#' && (
                    <a
                      href={selectedVideo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Open Original
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}