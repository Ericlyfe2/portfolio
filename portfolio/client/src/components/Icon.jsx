import {
  ShieldCheck, BarChart3, Code, Layers, Building2, Landmark, Zap,
  Award, Network, GraduationCap, Trophy, Star, Plane, MessageSquare,
  Languages, Rocket, Cloud, Smartphone, Hexagon, Leaf, Flame, UserRound,
  Megaphone, Users, MessageCircle, MapPin, Calendar, Briefcase, Send,
  ArrowRight, ExternalLink, Phone, Mail, Linkedin, Github, Menu, X,
} from 'lucide-react'

/* Maps the existing Font Awesome icon keys (kept in the data arrays)
   to consistent, tree-shakeable lucide-react stroke icons. */
const MAP = {
  'fa-shield-halved': ShieldCheck,
  'fa-chart-bar': BarChart3,
  'fa-code': Code,
  'fa-layer-group': Layers,
  'fa-university': Building2,
  'fa-landmark': Landmark,
  'fa-bolt': Zap,
  'fa-certificate': Award,
  'fa-network-wired': Network,
  'fa-graduation-cap': GraduationCap,
  'fa-trophy': Trophy,
  'fa-star': Star,
  'fa-plane-departure': Plane,
  'fa-comments': MessageSquare,
  'fa-language': Languages,
  'fa-rocket': Rocket,
  'fa-cloud': Cloud,
  'fa-mobile-screen': Smartphone,
  'fa-node': Hexagon,
  'fa-leaf': Leaf,
  'fa-fire': Flame,
  'fa-user-tie': UserRound,
  'fa-bullhorn': Megaphone,
  'fa-users': Users,
  'fa-comment-dots': MessageCircle,
  'fa-map-marker-alt': MapPin,
  'fa-calendar': Calendar,
  'fa-briefcase': Briefcase,
  'fa-paper-plane': Send,
  'fa-arrow-right': ArrowRight,
  'fa-arrow-up-right-from-square': ExternalLink,
  'fa-phone': Phone,
  'fa-envelope': Mail,
  'fa-linkedin-in': Linkedin,
  'fa-github': Github,
  'fa-whatsapp': MessageCircle,
  'fa-bars': Menu,
  'fa-times': X,
}

export default function Icon({ name, size = 16, className = '', strokeWidth = 2, ...rest }) {
  const Cmp = MAP[name]
  if (!Cmp) return null
  return (
    <Cmp
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    />
  )
}
