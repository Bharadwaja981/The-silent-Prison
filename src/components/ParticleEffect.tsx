import React, { useEffect, useState, useCallback } from 'react';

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

const ParticleEffect: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Particle[]>([]);
  const [lastMouseMove, setLastMouseMove] = useState(Date.now());
  const [isDarkMode, setIsDarkMode] = useState(true);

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
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      return {
        id: i,
        x,
        y,
        baseX: x,
        baseY: y,
        size: Math.random() * 2 + 1,
        speed: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.2 + 0.2,
        angle: Math.random() * Math.PI * 2,
        noiseOffsetX: Math.random() * Math.PI * 2,
        noiseOffsetY: Math.random() * Math.PI * 2
      };
    });
    setParticles(initialParticles);
  }, []);

  // Update particle positions
  useEffect(() => {
    let lastTime = performance.now();
    const updateParticles = () => {
      const currentTime = performance.now();
      const deltaTime = (currentTime - lastTime) / 16;
      const time = currentTime * 0.001;
      const timeSinceLastMove = currentTime - lastMouseMove;
      const isMoving = timeSinceLastMove < 150;
      
      setParticles(prevParticles => {
        const newParticles = new Array(prevParticles.length);
        
        for (let i = 0; i < prevParticles.length; i++) {
          const particle = prevParticles[i];
          let newX = particle.x;
          let newY = particle.y;
          let newOpacity = particle.opacity;
          let newAngle = particle.angle;
          
          if (isMoving) {
            const dx = mousePosition.x - particle.x;
            const dy = mousePosition.y - particle.y;
            const distance = Math.hypot(dx, dy);
            
            const trailAngle = Math.atan2(dy, dx);
            const trailDistance = 20 + (i * 3);
            const targetX = mousePosition.x - Math.cos(trailAngle) * trailDistance;
            const targetY = mousePosition.y - Math.sin(trailAngle) * trailDistance;
            
            const targetDx = targetX - particle.x;
            const targetDy = targetY - particle.y;
            const targetDistance = Math.hypot(targetDx, targetDy);
            const speedFactor = Math.min(1, targetDistance / 100);
            const moveSpeed = 0.3 * speedFactor * deltaTime;
            
            const swingOffset = Math.sin(time * 2 + particle.noiseOffsetX) * 5;
            const perpX = -Math.sin(trailAngle) * swingOffset;
            const perpY = Math.cos(trailAngle) * swingOffset;
            
            newX += targetDx * moveSpeed + perpX * deltaTime;
            newY += targetDy * moveSpeed + perpY * deltaTime;
            
            const proximityFactor = Math.max(0, 1 - (distance / 100));
            newOpacity = Math.min(0.9, 0.3 + proximityFactor * 0.7);
            newAngle = Math.atan2(dy, dx);
          } else {
            const time = performance.now() * 0.001;
            const individualOffset = particle.noiseOffsetX * 10;
            
            const radius = Math.min(50, timeSinceLastMove * 0.2);
            const angle = time + individualOffset;
            const targetX = particle.baseX + Math.cos(angle) * radius;
            const targetY = particle.baseY + Math.sin(angle) * radius;
            
            const noiseX = Math.sin(particle.noiseOffsetX * 0.5) * 2;
            const noiseY = Math.cos(particle.noiseOffsetY * 0.5) * 2;
            
            const dx = targetX - particle.x;
            const dy = targetY - particle.y;
            
            newX += (dx * 0.02 + noiseX) * deltaTime;
            newY += (dy * 0.02 + noiseY) * deltaTime;
            newOpacity = Math.max(0.2, particle.opacity - 0.002 * deltaTime);
            newAngle = Math.atan2(dy, dx) + Math.PI / 2;
          }

          newParticles[i] = {
            ...particle,
            x: newX,
            y: newY,
            opacity: newOpacity,
            angle: newAngle
          };
        }
        
        return newParticles;
      });
      
      lastTime = currentTime;
      requestAnimationFrame(updateParticles);
    };

    const frame = requestAnimationFrame(updateParticles);

    return () => cancelAnimationFrame(frame);
  }, [mousePosition, lastMouseMove]);

  // Track mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setLastMouseMove(performance.now());
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {particles.map((particle) => (
        <div
          key={particle.id}
          style={getParticleStyle(particle)}
        />
      ))}
    </div>
  );
};

export default ParticleEffect;
