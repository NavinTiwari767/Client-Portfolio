import { useEffect, useRef } from 'react';

const CanvasBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;

    // Resize handler
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix Rain config
    const alphabet = "01010101MERNSTACKMONGODBEXPRESSREACTNODEJSGITGITHUBRITIKA👩💻🚀0101";
    const fontSize = 14;
    let columns = Math.floor(canvas.width / fontSize);
    
    // Arrays for tracking fall heights
    let rainDrops = Array(columns).fill(1);

    // Colors mapping for cyberpunk glows
    const colors = [
      'rgba(0, 240, 255, ', // Neon Cyan
      'rgba(255, 0, 127, ', // Neon Pink
      'rgba(157, 78, 221, ' // Neon Purple
    ];

    const draw = () => {
      // Create slight opacity overlay to make trail effect
      ctx.fillStyle = 'rgba(3, 3, 3, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px Fira Code, Space Mono, monospace`;

      for (let i = 0; i < rainDrops.length; i++) {
        // Grab a random character
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        
        // Randomize neon colors based on columns index
        const baseColor = colors[i % colors.length];
        
        // Dynamic opacity: brighter at the tip of the stream
        const opacity = Math.random() * 0.4 + 0.3;
        ctx.fillStyle = `${baseColor}${opacity})`;

        // Draw character
        const x = i * fontSize;
        const y = rainDrops[i] * fontSize;
        ctx.fillText(text, x, y);

        // Reset drop height when off screen
        if (y > canvas.height && Math.random() > 0.985) {
          rainDrops[i] = 0;
        }
        
        // Increment height
        rainDrops[i]++;
      }
    };

    const animate = () => {
      draw();
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-30 pointer-events-none bg-[#030303] h-full w-full overflow-hidden">
      
      {/* Immersive background cyberpunk mesh grid */}
      <div className="absolute inset-0 cyber-grid opacity-25"></div>

      {/* Falling Matrix rain canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full opacity-[0.25]"
      />
      
      {/* Neon glowing cyberpunk ambient holographic orbs */}
      <div className="absolute top-[15%] right-[10%] w-[450px] h-[450px] bg-cyber-cyan/8 rounded-full blur-[140px] animate-pulse"></div>
      <div className="absolute bottom-[20%] left-[5%] w-[400px] h-[400px] bg-cyber-pink/6 rounded-full blur-[120px] animate-pulse" style={{animationDelay: '1.5s'}}></div>
      <div className="absolute top-[45%] left-[45%] w-[350px] h-[350px] bg-cyber-purple/5 rounded-full blur-[100px] animate-pulse" style={{animationDelay: '3s'}}></div>
      
      {/* Scanline CRT overlay filter */}
      <div className="absolute inset-0 cyber-scanlines opacity-10"></div>
      
      {/* Noise vignette filter */}
      <div className="absolute inset-0 opacity-[0.012]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`
      }}></div>

      {/* Radial vignette for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,rgba(3,3,3,0.85)_95%)]"></div>
    </div>
  );
};

export default CanvasBackground;
