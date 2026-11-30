export const Grid3DBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
      {/* Subtle Blueprint Grid */}
      <div 
        className="absolute inset-0 w-full h-full opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(16, 185, 129, 0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16, 185, 129, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />
      
      {/* Radial Vignette Mask to blend smoothly */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,transparent_0%,#090d16_80%)]" />

      {/* Subtle Glow Spheres */}
      <div className="absolute -top-32 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute top-48 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
    </div>
  );
};
