import {
  Sparkles, Sun, Droplets, Gem, Zap, Microscope, Syringe, Leaf, Scan, Wand,
  Flower2, Stethoscope, BadgeCheck, ShieldCheck, HandHeart, Award,
} from 'lucide-react'

const map = {
  Sparkles, Sun, Droplets, Gem, Zap, Microscope, Syringe, Leaf, Scan, Wand,
  Flower2, Stethoscope, BadgeCheck, ShieldCheck, HandHeart, Award,
}

export const Icon = ({ name, size = 24, ...rest }) => {
  const Cmp = map[name] ?? Sparkles
  return <Cmp size={size} strokeWidth={1.6} {...rest} />
}
