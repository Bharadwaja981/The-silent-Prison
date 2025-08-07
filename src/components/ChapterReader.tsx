import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { Settings, Bookmark, ArrowLeft, ArrowRight, Moon, Sun, Minus, Plus, RotateCcw } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  angle: number;
  baseX: number;
  baseY: number;
  noiseOffsetX: number;
  noiseOffsetY: number;
}

interface Chapter {
  id: number;
  title: string;
  volume: string;
  content: string;
}

// Sample chapters data
const chapters: readonly Chapter[] = [
  {
    id: 1,
    title: "The Shattered Moon",
    volume: "Volume I: Awakening",
    content: `The night sky bled silver fragments across Tenjiku's horizon. 

    Kael stood at the edge of the Obsidian Cliffs, watching the remnants of Luna cascade like tears of light into the void below. Each fragment carried with it a piece of the world's former peace, leaving behind only the Silent Prison that now held them all captive.

    "Another nightmare breach," whispered Lyra, her voice barely audible above the howling winds. Her eyes, once bright with hope, now reflected the same hollow emptiness that had consumed their world since the Moon's destruction.

    The power that coursed through Kael's veins felt foreign, dangerous. Every awakened soul in Tenjiku carried this burden now—the ability to reshape reality at the cost of their humanity. He clenched his fists, feeling the familiar burn of his Void Manipulation stirring beneath his skin.

    "We can't keep running," he said, turning to face his companion. "The Architects will find us eventually. And when they do..."

    Lyra's hand found his, her touch cold but reassuring. "Then we make them remember what they've taken from us."

    In the distance, the city of Oris glowed with an unnatural light—a beacon of false hope in a world where hope had died with the moon. The Guardians patrolled its streets, maintaining order through fear and the promise of protection from the nightmares that stalked the darkness.

    But Kael knew the truth. The real nightmare wasn't lurking in the shadows.

    It was the prison they had all accepted as salvation.`
  },
  {
    id: 2,
    title: "Echoes of the Void",
    volume: "Volume I: Awakening",
    content: `The marketplace of Oris buzzed with nervous energy, vendors hawking their wares while casting fearful glances at the sky. Even in daylight, the absence of the moon left an uncomfortable void that seemed to press down on everyone's consciousness.

    Kael moved through the crowd like a ghost, his hood pulled low to hide the telltale signs of his awakening. The silver veins that now marked his temples were a dead giveaway to any Guardian patrol, and discovery meant immediate conscription into their ranks—or worse.

    "Fresh nightmare essence! Ward your homes!" called out an old woman, her stall lined with glowing vials of suspicious origin. Kael paused, recognizing the familiar shimmer of concentrated fear. The black market for nightmare remnants had exploded since the moon's destruction, feeding off people's desperation for protection.

    A commotion erupted near the fountain at the marketplace's center. A young girl, no more than sixteen, stood surrounded by Guardian enforcers. Her hands glowed with an unstable purple energy that crackled and sparked dangerously.

    "New awakening," one of the Guards announced through his voice amplifier. "Step aside, citizens. This is Guild business."

    Kael felt his jaw clench. The girl's terror was palpable, her power responding to her emotions in increasingly violent bursts. He'd seen this before—new awakenings who couldn't control their abilities often ended up as casualties of the Guild's "protective custody."

    His hand moved instinctively to the crystal pendant hidden beneath his shirt. Lyra's gift pulsed with warm energy, a reminder of why he'd chosen exile over service to the Architects.

    The girl's scream pierced the air as her power exploded outward, shattering windows and sending civilians scrambling for cover. The Guards raised their containment fields, preparing to subdue her with methods that rarely left the awakened intact.

    Kael stepped forward, letting his hood fall back.

    "That's enough," he said quietly, his voice carrying the weight of the void itself.`
  }
] as const;

const ChapterReader: React.FC = () => {
  const [currentChapter, setCurrentChapter] = useState(1);
  const [fontSize, setFontSize] = useState(18);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [readingProgress, setReadingProgress] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Particle[]>([]);

  // Track last mouse movement time
  const [lastMouseMove, setLastMouseMove] = useState(Date.now());
  const [isMouseMoving, setIsMouseMoving] = useState(false);

  // Style particle based on its state
  const getParticleStyle = useCallback((particle: Particle) => ({
    position: 'absolute' as const,
    left: `${particle.x}px`,
    top: `${particle.y}px`,
    width: particle.size,
    height: particle.size,
    opacity: particle.opacity,
    background: isDarkMode 
      ? `rgba(255, 255, 255, ${0.4 + particle.opacity * 0.6})` 
      : `rgba(0, 0, 0, ${0.3 + particle.opacity * 0.7})`,
    boxShadow: `0 0 ${particle.size * 3}px ${particle.size}px rgba(${
      isDarkMode ? '255, 255, 255' : '0, 0, 0'
    }, ${particle.opacity * 0.5})`,
    borderRadius: '50%',
    transform: `translate(-50%, -50%) scale(${1 + particle.opacity * 0.5}) rotate(${particle.angle}rad)`,
    willChange: 'transform, opacity, left, top',
    transition: 'background 0.2s ease-out, box-shadow 0.2s ease-out'
  }), [isDarkMode]);

  // Initialize particles
  useEffect(() => {
    const initialParticles: Particle[] = Array.from({ length: 30 }, (_, i) => {
      // Randomize initial positions across the screen
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      
      // Each particle gets unique properties for more varied movement
      return {
        id: i,
        x,
        y,
        baseX: x,
        baseY: y,
        size: Math.random() * 2 + 1, // Smaller size range for better performance
        speed: Math.random() * 1.5 + 0.5, // Varied speeds
        opacity: Math.random() * 0.2 + 0.2, // Start more transparent
        angle: Math.random() * Math.PI * 2,
        noiseOffsetX: Math.random() * Math.PI * 2,
        noiseOffsetY: Math.random() * Math.PI * 2
      };
    });
    setParticles(initialParticles);
  }, []);

  // Update particle positions with optimized calculations
  useEffect(() => {
    let lastTime = performance.now();
    const updateParticles = () => {
      const currentTime = performance.now();
      const deltaTime = (currentTime - lastTime) / 16; // Normalize to ~60fps
      const time = currentTime * 0.001; // Current time in seconds for animations
      const timeSinceLastMove = currentTime - lastMouseMove;
      const isMoving = timeSinceLastMove < 150; // Slightly longer detection time for smoother transitions
      
      setParticles(prevParticles => {
        const newParticles = new Array(prevParticles.length);
        
        for (let i = 0; i < prevParticles.length; i++) {
          const particle = prevParticles[i];
          let newX = particle.x;
          let newY = particle.y;
          let newOpacity = particle.opacity;
          let newAngle = particle.angle;
          
          if (isMoving) {
            // Create a trailing effect behind the mouse
            const dx = mousePosition.x - particle.x;
            const dy = mousePosition.y - particle.y;
            const distance = Math.hypot(dx, dy);
            
            // Each particle has a different target position behind the mouse
            const trailAngle = Math.atan2(dy, dx);
            const trailDistance = 20 + (i * 3); // Increasing distance for each particle
            const targetX = mousePosition.x - Math.cos(trailAngle) * trailDistance;
            const targetY = mousePosition.y - Math.sin(trailAngle) * trailDistance;
            
            // Faster movement for particles further from their target
            const targetDx = targetX - particle.x;
            const targetDy = targetY - particle.y;
            const targetDistance = Math.hypot(targetDx, targetDy);
            const speedFactor = Math.min(1, targetDistance / 100);
            const moveSpeed = 0.3 * speedFactor * deltaTime;
            
            // Add swooping motion
            const swingOffset = Math.sin(time * 2 + particle.noiseOffsetX) * 5;
            const perpX = -Math.sin(trailAngle) * swingOffset;
            const perpY = Math.cos(trailAngle) * swingOffset;
            
            // Move towards target position with swooping effect
            newX += targetDx * moveSpeed + perpX * deltaTime;
            newY += targetDy * moveSpeed + perpY * deltaTime;
            
            // Particles get more visible as they get closer to mouse
            const proximityFactor = Math.max(0, 1 - (distance / 100));
            newOpacity = Math.min(0.9, 0.3 + proximityFactor * 0.7);
            newAngle = Math.atan2(dy, dx); // Face movement direction
          } else {
            // Natural scatter behavior
            const time = performance.now() * 0.001; // Current time in seconds
            const individualOffset = particle.noiseOffsetX * 10; // Different for each particle
            
            // Spiral outward pattern with noise
            const radius = Math.min(50, timeSinceLastMove * 0.2);
            const angle = time + individualOffset;
            const targetX = particle.baseX + Math.cos(angle) * radius;
            const targetY = particle.baseY + Math.sin(angle) * radius;
            
            // Add some random movement
            const noiseX = Math.sin(particle.noiseOffsetX * 0.5) * 2;
            const noiseY = Math.cos(particle.noiseOffsetY * 0.5) * 2;
            
            // Smooth movement towards scatter position
            const scatterSpeed = 0.04 * deltaTime;
            newX += (targetX - particle.x + noiseX) * scatterSpeed;
            newY += (targetY - particle.y + noiseY) * scatterSpeed;
            
            // Fade out gradually
            newOpacity = Math.max(0.15, particle.opacity - 0.02 * deltaTime);
            newAngle = angle; // Rotate with movement
          }
          
          newParticles[i] = {
            ...particle,
            x: newX,
            y: newY,
            opacity: newOpacity,
            angle: newAngle,
            noiseOffsetX: particle.noiseOffsetX + 0.01 * deltaTime,
            noiseOffsetY: particle.noiseOffsetY + 0.01 * deltaTime
          };
        }
        
        return newParticles;
      });
      
      lastTime = currentTime;
      animationFrameId = requestAnimationFrame(updateParticles);
    };

    let animationFrameId = requestAnimationFrame(updateParticles);
    return () => cancelAnimationFrame(animationFrameId);
  }, [mousePosition, lastMouseMove]);

  // Track mouse position and movement state
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setLastMouseMove(Date.now());
      setIsMouseMoving(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Update reading progress on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrolled / maxHeight) * 100;
      setReadingProgress(Math.min(progress, 100));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentChapterData = useMemo(() => 
    chapters.find(c => c.id === currentChapter) || chapters[0]
  , [currentChapter]);

  return (
    <div className={`min-h-screen transition-all duration-300 lg:ml-20 relative overflow-hidden ${
      isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-100 text-gray-900'
    }`}>
      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute pointer-events-none"
            style={getParticleStyle(particle)}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 lg:left-20 right-0 z-30">
        <div className="h-1 bg-gray-700">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300"
            style={{ width: `${readingProgress}%` }}
          />
        </div>
      </div>

      {/* Chapter Navigation Header */}
      <header className={`sticky top-0 z-20 border-b transition-all duration-300 ${
        isDarkMode ? 'bg-gray-800/95 border-gray-700' : 'bg-white/95 border-gray-300'
      } backdrop-blur-sm`}>
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentChapter(Math.max(1, currentChapter - 1))}
              disabled={currentChapter === 1}
              className="p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700"
            >
              <ArrowLeft size={20} />
            </button>
            
            <div>
              <h1 className="font-orbitron font-bold text-lg">{currentChapterData.title}</h1>
              <p className="text-sm text-blue-400">{currentChapterData.volume}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setBookmarked(!bookmarked)}
              className={`p-2 rounded-lg transition-all duration-300 ${
                bookmarked ? 'text-yellow-400 bg-yellow-400/20' : 'hover:bg-gray-700'
              }`}
            >
              <Bookmark size={20} fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
            
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Settings size={20} />
            </button>
            
            <button
              onClick={() => setCurrentChapter(Math.min(chapters.length, currentChapter + 1))}
              disabled={currentChapter === chapters.length}
              className="p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Settings Panel */}
      {showSettings && (
        <div className={`fixed top-16 right-4 z-30 p-6 rounded-xl shadow-2xl border transition-all duration-300 ${
          isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'
        }`}>
          <h3 className="font-orbitron font-bold mb-4">Reading Settings</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Theme</label>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
                <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Font Size</label>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                  className="p-1 rounded hover:bg-gray-700 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center">{fontSize}px</span>
                <button
                  onClick={() => setFontSize(Math.min(24, fontSize + 2))}
                  className="p-1 rounded hover:bg-gray-700 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
            
            <button
              onClick={() => {
                setFontSize(18);
                setIsDarkMode(true);
              }}
              className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700 transition-colors w-full"
            >
              <RotateCcw size={16} />
              <span>Reset to Default</span>
            </button>
          </div>
        </div>
      )}

      {/* Chapter Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <article 
          className={`prose prose-lg max-w-none leading-relaxed ${
            isDarkMode ? 'prose-invert' : ''
          }`}
          style={{ fontSize: `${fontSize}px` }}
        >
          {currentChapterData.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="mb-6 leading-relaxed first-letter:ml-6">
              {paragraph.trim()}
            </p>
          ))}
        </article>
      </main>
    </div>
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrolled / maxHeight) * 100;
      setReadingProgress(Math.min(progress, 100));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen transition-all duration-300 lg:ml-20 relative overflow-hidden ${
      isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-100 text-gray-900'
    }`}>
      {/* Floating Particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute pointer-events-none"
          style={getParticleStyle(particle)}
        />
      ))}
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 lg:left-20 right-0 z-30">
        <div className="h-1 bg-gray-700">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300"
            style={{ width: `${readingProgress}%` }}
          />
        </div>
      </div>

      {/* Chapter Navigation Header */}
      <header className={`sticky top-0 z-20 border-b transition-all duration-300 ${
        isDarkMode ? 'bg-gray-800/95 border-gray-700' : 'bg-white/95 border-gray-300'
      } backdrop-blur-sm`}>
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentChapter(Math.max(1, currentChapter - 1))}
              disabled={currentChapter === 1}
              className="p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700"
            >
              <ArrowLeft size={20} />
            </button>
            
            <div>
              <h1 className="font-orbitron font-bold text-lg">{currentChapterData.title}</h1>
              <p className="text-sm text-blue-400">{currentChapterData.volume}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setBookmarked(!bookmarked)}
              className={`p-2 rounded-lg transition-all duration-300 ${
                bookmarked ? 'text-yellow-400 bg-yellow-400/20' : 'hover:bg-gray-700'
              }`}
            >
              <Bookmark size={20} fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
            
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Settings size={20} />
            </button>
            
            <button
              onClick={() => setCurrentChapter(Math.min(chapters.length, currentChapter + 1))}
              disabled={currentChapter === chapters.length}
              className="p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Settings Panel */}
      {showSettings && (
        <div className={`fixed top-16 right-4 z-30 p-6 rounded-xl shadow-2xl border transition-all duration-300 ${
          isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'
        }`}>
          <h3 className="font-orbitron font-bold mb-4">Reading Settings</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Theme</label>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
                <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Font Size</label>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                  className="p-1 rounded hover:bg-gray-700 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center">{fontSize}px</span>
                <button
                  onClick={() => setFontSize(Math.min(24, fontSize + 2))}
                  className="p-1 rounded hover:bg-gray-700 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
            
            <button
              onClick={() => {
                setFontSize(18);
                setIsDarkMode(true);
              }}
              className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700 transition-colors w-full"
            >
              <RotateCcw size={16} />
              <span>Reset to Default</span>
            </button>
          </div>
        </div>
      )}

      {/* Chapter Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <article 
          className={`prose prose-lg max-w-none leading-relaxed ${
            isDarkMode ? 'prose-invert' : ''
          }`}
          style={{ fontSize: `${fontSize}px` }}
        >
          {currentChapterData.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="mb-6 leading-relaxed first-letter:ml-6">
              {paragraph.trim()}
            </p>
          ))}
        </article>

        {/* Chapter Navigation Footer */}
        <div className="flex justify-between items-center mt-16 pt-8 border-t border-gray-700">
          <button
            onClick={() => setCurrentChapter(Math.max(1, currentChapter - 1))}
            disabled={currentChapter === 1}
            className="flex items-center space-x-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            <ArrowLeft size={16} />
            <span>Previous Chapter</span>
          </button>
          
          <div className="text-center">
            <p className="text-sm text-gray-400">Chapter {currentChapter} of {chapters.length}</p>
          </div>
          
          <button
            onClick={() => setCurrentChapter(Math.min(chapters.length, currentChapter + 1))}
            disabled={currentChapter === chapters.length}
            className="flex items-center space-x-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            <span>Next Chapter</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </main>
    </div>
  );
};

export default ChapterReader;