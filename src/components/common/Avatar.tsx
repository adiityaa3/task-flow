interface AvatarProps {
  color: string;
  name: string;
}

export default function Avatar({ color, name }: AvatarProps) {
  return (
    <div
      className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold transition-all duration-300"
      style={{ backgroundColor: color }}
    >
      {name}
    </div>
  );
}