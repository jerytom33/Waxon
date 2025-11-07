import React, { useRef, useEffect } from 'react';

// Star properties for parallax layers
interface Star {
  x: number;
  y: number;
  z: number; // Represents depth for parallax
  radius: number;
}

// Nebula cloud properties
interface NebulaCloud {
    x: number;
    y: number;
    radius: number;
    color: string;
    speedX: number;
    speedY: number;
}

const StellarBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let stars: Star[] = [];
    let nebulaClouds: NebulaCloud[] = [];
    const starCount = 400;
    const nebulaCount = 5;
    
    let canvasWidth: number, canvasHeight: number;

    const resizeCanvas = () => {
      canvasWidth = window.innerWidth;
      // Cap height to prevent it from taking the full page on long pages
      canvasHeight = Math.min(window.innerHeight, 800); 
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
    };

    const init = () => {
      resizeCanvas();
      
      // Initialize stars with random positions and depths (z)
      stars = [];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvasWidth,
          y: Math.random() * canvasHeight,
          z: Math.random() * canvasWidth, // Depth
          radius: Math.random() * 1.5,
        });
      }
      
      // Initialize nebula clouds
      nebulaClouds = [];
      const nebulaColors = [
          'rgba(147, 51, 234, 0.1)', // purple-600
          'rgba(217, 70, 239, 0.1)', // fuchsia-500
          'rgba(48, 25, 52, 0.15)', // Darker purple
      ];

      for (let i = 0; i < nebulaCount; i++) {
          nebulaClouds.push({
              x: Math.random() * canvasWidth,
              y: Math.random() * canvasHeight,
              radius: Math.random() * 300 + 200,
              color: nebulaColors[i % nebulaColors.length],
              speedX: (Math.random() - 0.5) * 0.1,
              speedY: (Math.random() - 0.5) * 0.1,
          });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      
      // Draw and move nebula clouds
      ctx.globalCompositeOperation = 'lighter';
      nebulaClouds.forEach(cloud => {
          cloud.x += cloud.speedX;
          cloud.y += cloud.speedY;

          // Wrap around edges
          if (cloud.x > canvasWidth + cloud.radius) cloud.x = -cloud.radius;
          if (cloud.x < -cloud.radius) cloud.x = canvasWidth + cloud.radius;
          if (cloud.y > canvasHeight + cloud.radius) cloud.y = -cloud.radius;
          if (cloud.y < -cloud.radius) cloud.y = canvasHeight + cloud.radius;

          const gradient = ctx.createRadialGradient(cloud.x, cloud.y, 0, cloud.x, cloud.y, cloud.radius);
          gradient.addColorStop(0, cloud.color.replace('0.1', '0.2')); // Brighter center
          gradient.addColorStop(1, cloud.color.replace('0.1', '0'));   // Fade out at edge

          ctx.beginPath();
          ctx.arc(cloud.x, cloud.y, cloud.radius, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
      });
      ctx.globalCompositeOperation = 'source-over';


      // Draw and move stars for 3D parallax effect
      const focalLength = canvasWidth / 2;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      
      stars.forEach(star => {
        // Move stars "towards" the viewer
        star.z -= 0.2;

        // Reset star if it's behind the viewer
        if (star.z <= 0) {
          star.x = Math.random() * canvasWidth;
          star.y = Math.random() * canvasHeight;
          star.z = canvasWidth;
        }

        const perspective = focalLength / star.z;
        const screenX = (star.x - canvasWidth / 2) * perspective + canvasWidth / 2;
        const screenY = (star.y - canvasHeight / 2) * perspective + canvasHeight / 2;
        const alpha = (1 - star.z / canvasWidth) * 0.8; // Fade in as they get closer
        const radius = star.radius * perspective;

        if (screenX > 0 && screenX < canvasWidth && screenY > 0 && screenY < canvasHeight) {
          ctx.beginPath();
          ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.fill();
        }
      });

      animationFrameId.current = requestAnimationFrame(animate);
    };

    init();
    animate();

    window.addEventListener('resize', init);
    
    return () => {
      window.removeEventListener('resize', init);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    }
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full z-0 opacity-70"
    />
  );
};

export default StellarBackground;
