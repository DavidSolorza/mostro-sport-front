import {
  Shield,
  Users,
  KeyRound,
  Lock,
  UserCircle,
  Trophy,
  Activity,
  BarChart3,
  Coins,
  Ticket,
  UserCheck,
  Award,
  Building2,
  UserRound,
  MessageCircle,
  Dumbbell,
  CircleDot,
  CreditCard,
} from 'lucide-react';

export const NAV_ITEMS = [
  {
    group: 'Competicion',
    items: [
      { to: '/sports/torneos', label: 'Torneos', icon: Trophy },
      { to: '/sports/desarrollo', label: 'Desarrollo del Torneo', icon: BarChart3 },
      { to: '/sports/partidos', label: 'Partidos y Marcador', icon: Trophy },
      { to: '/sports/pizarra', label: 'Seguimiento en Vivo', icon: Activity },
    ],
  },
  {
    group: 'Gestion Deportiva',
    items: [
      { to: '/sports/deportes', label: 'Deportes', icon: Dumbbell },
      { to: '/sports/equipos', label: 'Equipos', icon: Users },
      { to: '/sports/jugadores', label: 'Jugadores', icon: UserRound },
      { to: '/sports/habilidades', label: 'Habilidades', icon: Award },
      { to: '/sports/escenarios', label: 'Escenarios', icon: Building2 },
      { to: '/sports/pelotas', label: 'Pelotas', icon: CircleDot },
    ],
  },
  {
    group: 'Aficionados',
    items: [
      { to: '/sports/boletos', label: 'Boletos y Localidades', icon: Ticket },
      { to: '/sports/apuestas', label: 'Apuestas Deportivas', icon: Coins },
      { to: '/sports/aficionado', label: 'Perfil Aficionado', icon: UserCheck },
      { to: '/sports/metodos-pago', label: 'Metodos de Pago', icon: CreditCard },
    ],
  },
  {
    group: 'Comunidad',
    items: [
      { to: '/sports/chat', label: 'Chat de hinchas', icon: MessageCircle },
    ],
  },
  {
    group: 'Control de Acceso',
    items: [
      { to: '/admin/users', label: 'Usuarios', icon: Users },
      { to: '/admin/roles', label: 'Roles', icon: KeyRound },
      { to: '/admin/roles/1/permissions', label: 'Matriz de Permisos', icon: Shield },
      { to: '/admin/permissions', label: 'Catalogo de Permisos', icon: Lock },
    ],
  },
  {
    group: 'Cuenta',
    items: [
      { to: '/profile', label: 'Mi Perfil y Seguridad', icon: UserCircle },
    ],
  },
];
