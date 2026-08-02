interface BlurCircleProps {
  className?: string;
  size?: string;
  color?: string;
}

export default function BlurCircle({ 
  className = "", 
  size = "h-[400px] w-[400px]", 
  color = "bg-[#ff4d79]/10" 
}: BlurCircleProps) {
  return (
    <div 
      className={`absolute rounded-full blur-[140px] pointer-events-none ${size} ${color} ${className}`} 
    />
  );
}