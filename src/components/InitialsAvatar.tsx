interface InitialsAvatarProps {
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-20 w-20 text-xl",
};

const colors = [
  "bg-[hsl(var(--gold)/0.15)] text-[hsl(var(--gold))]",
  "bg-[hsl(var(--gold)/0.1)] text-[hsl(var(--gold-dim))]",
  "bg-secondary text-foreground",
];

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function pickColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

const InitialsAvatar = ({ name, size = "lg", className = "" }: InitialsAvatarProps & { size?: "sm" | "md" | "lg" | "xl" }) => (
  <div
    className={`rounded-full flex items-center justify-center font-display font-semibold shrink-0 ${sizeMap[size]} ${pickColor(name)} ${className}`}
  >
    {getInitials(name)}
  </div>
);

export default InitialsAvatar;
