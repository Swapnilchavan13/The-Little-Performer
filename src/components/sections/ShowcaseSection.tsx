import { motion } from "framer-motion";
import { Play, Film } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FloatingMask, FloatingNote, FloatingStar, AnimatedBlob, ConfettiDots } from "@/components/decorations/FloatingElements";

interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  videoUrl?: string;
  gradientClass: string;
}

const showcaseVideos: VideoItem[] = [
  {
    id: "1",
    title: "A Day at TLP",
    description: "Watch our little performers explore music, movement, and storytelling in a joyful, supportive environment.",
    thumbnail: undefined,
    videoUrl: undefined,
    gradientClass: "from-tlp-blue/30 via-tlp-purple/20 to-tlp-blue-light",
  },
  {
    id: "2",
    title: "Building Confidence Through Play",
    description: "See how our age-appropriate activities help children find their voice and express themselves freely.",
    thumbnail: undefined,
    videoUrl: undefined,
    gradientClass: "from-tlp-coral/30 via-tlp-yellow/20 to-tlp-coral-light",
  },
  {
    id: "3",
    title: "Year-End Showcase 2026",
    description: "A glimpse of our children's journey from shy beginners to confident storytellers.",
    thumbnail: undefined,
    videoUrl: undefined,
    gradientClass: "from-tlp-purple/30 via-tlp-blue/20 to-tlp-purple-light",
  },
];

function VideoCard({ video, onClick, index }: { video: VideoItem; onClick: () => void; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      {/* Thumbnail */}
      <div className={`relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br ${video.gradientClass} mb-4 shadow-soft group-hover:shadow-card transition-all duration-300 border-2 border-border/30`}>
        {video.thumbnail ? (
          <img 
            src={video.thumbnail} 
            alt={video.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Film className="w-16 h-16 text-foreground/20" />
            </motion.div>
          </div>
        )}
        
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300">
          <motion.div 
            className="w-16 h-16 rounded-full bg-gradient-to-br from-tlp-coral to-tlp-purple flex items-center justify-center shadow-card"
            whileHover={{ scale: 1.1 }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Play className="w-7 h-7 text-primary-foreground ml-1" fill="currentColor" />
          </motion.div>
        </div>
        
        {/* Coming soon badge for placeholder videos */}
        {!video.videoUrl && (
          <motion.div 
            className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm px-3 py-1 rounded-full border border-border/50"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-xs font-medium text-muted-foreground">✨ Coming Soon</span>
          </motion.div>
        )}
        
        {/* Decorative stars */}
        <FloatingStar className="top-4 left-4" size="sm" delay={index * 0.3} />
      </div>
      
      {/* Title & Description */}
      <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {video.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {video.description}
      </p>
    </motion.div>
  );
}

export function ShowcaseSection() {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  return (
    <section id="showcase" className="section-padding bg-gradient-to-b from-tlp-purple-light/30 via-tlp-yellow-light/20 to-background relative overflow-hidden">
      {/* Background decorations */}
      <AnimatedBlob color="blue" size="lg" className="-top-32 -left-20" delay={0} />
      <AnimatedBlob color="yellow" size="md" className="bottom-20 -right-20" delay={1.5} />
      
      {/* Floating elements */}
      <FloatingMask className="top-20 right-[8%] hidden md:block" delay={0.3} />
      <FloatingNote className="bottom-32 left-[6%] hidden md:block" delay={0.9} />
      <FloatingStar className="top-40 left-[12%]" delay={0.5} size="md" />
      <FloatingStar className="bottom-24 right-[18%]" delay={1.2} size="sm" />
      
      {/* Confetti */}
      <ConfettiDots count={8} />

      <div className="container-wide mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.span 
            className="inline-block text-primary text-sm font-medium uppercase tracking-wider mb-4 px-4 py-2 bg-tlp-blue-light rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            See Us in Action
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
            Watch The Little Performers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get a glimpse of the magic that happens when children discover 
            the joy of musical theatre in a nurturing environment.
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {showcaseVideos.map((video, index) => (
            <VideoCard 
              key={video.id} 
              video={video} 
              index={index}
              onClick={() => setSelectedVideo(video)}
            />
          ))}
        </div>

        {/* Placeholder note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-tlp-yellow-light via-tlp-coral-light to-tlp-purple-light border border-border/30">
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎬
            </motion.span>
            <span className="text-muted-foreground text-sm">
              Videos from our sessions will be added as we begin our journey in February 2026.
            </span>
          </div>
        </motion.div>
      </div>

      {/* Video Dialog */}
      <Dialog open={!!selectedVideo} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="font-serif text-2xl">
              {selectedVideo?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="p-6">
            {selectedVideo?.videoUrl ? (
              <div className="aspect-video rounded-xl overflow-hidden bg-muted">
                <video 
                  src={selectedVideo.videoUrl} 
                  controls 
                  className="w-full h-full"
                  autoPlay
                />
              </div>
            ) : (
              <div className={`aspect-video rounded-xl overflow-hidden bg-gradient-to-br ${selectedVideo?.gradientClass} flex flex-col items-center justify-center relative`}>
                <ConfettiDots count={6} />
                <Film className="w-20 h-20 text-foreground/20 mb-4" />
                <p className="text-foreground font-medium">Video coming soon</p>
                <p className="text-muted-foreground text-sm mt-2 max-w-md text-center px-4">
                  {selectedVideo?.description}
                </p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
