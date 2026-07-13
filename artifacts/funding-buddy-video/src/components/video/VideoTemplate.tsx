import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVideoPlayer } from '@/lib/video';
import { Intro } from './video_scenes/Intro';
import { Reveal } from './video_scenes/Reveal';
import { Scale } from './video_scenes/Scale';
import { Workflow } from './video_scenes/Workflow';
import { Outro } from './video_scenes/Outro';

export const SCENE_DURATIONS = {
  intro: 9000,
  reveal: 7000,
  scale: 8000,
  workflow: 11000,
  outro: 10000,
};

const SCENE_COMPONENTS: Record<string, React.ComponentType> = {
  intro: Intro,
  reveal: Reveal,
  scale: Scale,
  workflow: Workflow,
  outro: Outro,
};

export default function VideoTemplate({
  durations = SCENE_DURATIONS,
  loop = true,
  onSceneChange,
}: {
  durations?: Record<string, number>;
  loop?: boolean;
  onSceneChange?: (sceneKey: string) => void;
} = {}) {
  const { currentSceneKey } = useVideoPlayer({ durations, loop });

  useEffect(() => {
    onSceneChange?.(currentSceneKey);
  }, [currentSceneKey, onSceneChange]);

  const baseSceneKey = currentSceneKey.replace(/_r[12]$/, '') as keyof typeof SCENE_DURATIONS;
  const sceneIndex = Object.keys(SCENE_DURATIONS).indexOf(baseSceneKey);
  const SceneComponent = SCENE_COMPONENTS[baseSceneKey];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0B1D3E]">
      {/* Persistent Background Layer */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0 opacity-40 mix-blend-screen"
          style={{
            backgroundImage: `url(${import.meta.env.BASE_URL}bg-waves.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          animate={{
            scale: [1.1, 1.2, 1.1],
            x: ['-2%', '2%', '-2%'],
            y: ['-1%', '1%', '-1%'],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        />
        
        <motion.div
          className="absolute inset-0 opacity-50 mix-blend-color-dodge"
          style={{
            backgroundImage: `url(${import.meta.env.BASE_URL}bg-particles.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
          animate={{
            opacity: sceneIndex === 1 || sceneIndex === 4 ? 0.8 : 0.3,
            scale: sceneIndex === 1 ? 1.1 : 1.05
          }}
          transition={{ duration: 2, ease: 'easeInOut' }}
        />

        {/* Ambient gradients */}
        <motion.div 
          className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, #00A8C8 0%, transparent 70%)' }}
          animate={{
            opacity: [0.2, 0.4, 0.2],
            x: sceneIndex === 3 ? '40vw' : '0vw'
          }}
          transition={{ duration: 4, ease: 'easeInOut' }}
        />
      </div>

      {/* Persistent Accent/Brand Shapes */}
      <motion.div
        className="absolute z-10 w-[2px] bg-[#38BDF8]"
        animate={{
          left: ['10%', '5%', '95%', '15%', '50%'][sceneIndex],
          height: ['0%', '100%', '30%', '80%', '0%'][sceneIndex],
          top: ['50%', '0%', '35%', '10%', '50%'][sceneIndex],
          opacity: sceneIndex === 4 ? 0 : 0.5,
        }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />
      
      <motion.div
        className="absolute z-10 h-[2px] bg-[#00A8C8]"
        animate={{
          top: ['80%', '20%', '10%', '90%', '50%'][sceneIndex],
          width: ['0%', '40%', '80%', '30%', '0%'][sceneIndex],
          left: ['30%', '60%', '10%', '5%', '50%'][sceneIndex],
          opacity: sceneIndex === 4 ? 0 : 0.4,
        }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Foreground Scenes */}
      <div className="relative z-20 w-full h-full">
        <AnimatePresence mode="popLayout">
          {SceneComponent && <SceneComponent key={currentSceneKey} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
