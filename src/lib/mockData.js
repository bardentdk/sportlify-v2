export const mockTeam = {
  id: 'team-1',
  name: 'FC Spartans',
  sport: 'Football',
  description: 'Une équipe passionnée de football amateur basée à Paris.',
  color: '#10b981',
  memberCount: 18,
}

export const mockMembers = [
  { id: '1', full_name: 'Alexandre Martin', position: 'Gardien', jersey_number: 1, role: 'admin', avatar_url: null },
  { id: '2', full_name: 'Lucas Bernard', position: 'Défenseur', jersey_number: 5, role: 'player', avatar_url: null },
  { id: '3', full_name: 'Thomas Petit', position: 'Défenseur', jersey_number: 4, role: 'player', avatar_url: null },
  { id: '4', full_name: 'Hugo Moreau', position: 'Milieu', jersey_number: 8, role: 'player', avatar_url: null },
  { id: '5', full_name: 'Maxime Laurent', position: 'Milieu', jersey_number: 10, role: 'player', avatar_url: null },
  { id: '6', full_name: 'Antoine Simon', position: 'Attaquant', jersey_number: 9, role: 'player', avatar_url: null },
  { id: '7', full_name: 'Nicolas Dubois', position: 'Attaquant', jersey_number: 11, role: 'player', avatar_url: null },
  { id: '8', full_name: 'Pierre Lefebvre', position: 'Milieu', jersey_number: 6, role: 'coach', avatar_url: null },
  { id: '9', full_name: 'Julien Leroy', position: 'Défenseur', jersey_number: 2, role: 'player', avatar_url: null },
  { id: '10', full_name: 'Kevin Roux', position: 'Défenseur', jersey_number: 3, role: 'player', avatar_url: null },
  { id: '11', full_name: 'Florian David', position: 'Milieu', jersey_number: 7, role: 'player', avatar_url: null },
  { id: '12', full_name: 'Romain Bertrand', position: 'Attaquant', jersey_number: 23, role: 'player', avatar_url: null },
]

export const mockEvents = [
  {
    id: 'evt-1',
    title: 'Match vs FC Eagles',
    type: 'match',
    location: 'Stade Municipal de Paris',
    start_time: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    end_time: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 90 * 60 * 1000).toISOString(),
    is_home: true,
    opponent: 'FC Eagles',
    status: 'scheduled',
    description: 'Match de championnat district. Concentration maximale requise.',
    present_count: 9,
    absent_count: 2,
    maybe_count: 1,
  },
  {
    id: 'evt-2',
    title: 'Entraînement tactique',
    type: 'training',
    location: 'Terrain d\'entraînement Bois de Vincennes',
    start_time: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    end_time: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000 + 120 * 60 * 1000).toISOString(),
    is_home: null,
    opponent: null,
    status: 'scheduled',
    description: 'Focus sur les phases défensives et les transitions rapides.',
    present_count: 11,
    absent_count: 1,
    maybe_count: 0,
  },
  {
    id: 'evt-3',
    title: 'Match vs Olympique Roissy',
    type: 'match',
    location: 'Stade Roissy-en-France',
    start_time: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString(),
    end_time: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000 + 90 * 60 * 1000).toISOString(),
    is_home: false,
    opponent: 'Olympique Roissy',
    status: 'scheduled',
    description: 'Déplacement à Roissy. Covoiturage organisé.',
    present_count: 7,
    absent_count: 3,
    maybe_count: 2,
  },
  {
    id: 'evt-4',
    title: 'Réunion de saison',
    type: 'meeting',
    location: 'Bar Le Central, Paris',
    start_time: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    end_time: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000).toISOString(),
    is_home: null,
    opponent: null,
    status: 'completed',
    description: 'Bilan mi-saison et objectifs pour la suite.',
    present_count: 14,
    absent_count: 2,
    maybe_count: 0,
  },
]

export const mockMessages = [
  {
    id: 'msg-1',
    content: '🏆 Victoire 3-1 contre l\'AS Vincennes ! Bravo à toute l\'équipe, on continue sur cette lancée !',
    type: 'announcement',
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    user: { full_name: 'Alexandre Martin', position: 'Gardien' },
  },
  {
    id: 'msg-2',
    content: 'RDV samedi à 14h au terrain pour l\'échauffement. Ne pas oublier les chaussettes vertes !',
    type: 'message',
    created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    user: { full_name: 'Pierre Lefebvre', position: 'Coach' },
  },
  {
    id: 'msg-3',
    content: 'Quelqu\'un peut me donner un lift samedi ? Je suis sans voiture ce week-end.',
    type: 'message',
    created_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    user: { full_name: 'Florian David', position: 'Milieu' },
  },
  {
    id: 'msg-4',
    content: 'Pas de problème Florian, je passe te chercher à 13h30 !',
    type: 'message',
    created_at: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(),
    user: { full_name: 'Lucas Bernard', position: 'Défenseur' },
  },
  {
    id: 'msg-5',
    content: '📋 IMPORTANT : Le prochain match est un match décisif pour la montée. On compte sur tout le monde à 100%.',
    type: 'announcement',
    created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    user: { full_name: 'Pierre Lefebvre', position: 'Coach' },
  },
]

export const mockStats = {
  wins: 8,
  draws: 3,
  losses: 2,
  goalsFor: 24,
  goalsAgainst: 11,
  attendanceRate: 87,
  upcomingEvents: 3,
  activeMembers: 12,
}

export const mockUser = {
  id: 'user-demo',
  full_name: 'Vous (Demo)',
  username: 'demo_user',
  position: 'Milieu',
  jersey_number: 10,
  bio: 'Passionné de football depuis 15 ans. Capitaine de l\'équipe réserve pendant 3 saisons.',
  email: 'demo@sportlify.app',
}

export const mockPolls = [
  {
    id: 'poll-1',
    question: 'Quel maillot pour le match de samedi ?',
    description: 'On a deux jeux disponibles. Préférence ?',
    emoji: '👕',
    type: 'single',
    closes_at: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    author: { full_name: 'Pierre Lefebvre', position: 'Coach', avatarIdx: 8 },
    total_votes: 9,
    my_vote: 'a',
    options: [
      { id: 'a', label: 'Maillot vert classique', votes: 6, voters: ['AM', 'LB', 'TP', 'HM', 'ML', 'AS'] },
      { id: 'b', label: 'Maillot blanc extérieur', votes: 3, voters: ['ND', 'PL', 'JL'] },
    ],
  },
  {
    id: 'poll-2',
    question: 'Restaurant d\'équipe : quel jour vous arrange ?',
    description: 'Soirée pour fêter la mi-saison. On vise un vendredi soir.',
    emoji: '🍕',
    type: 'multi',
    closes_at: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    author: { full_name: 'Alexandre Martin', position: 'Capitaine', avatarIdx: 1 },
    total_votes: 11,
    my_vote: null,
    options: [
      { id: 'a', label: 'Vendredi 12 janvier', votes: 7, voters: ['LB','TP','HM','ML','AS','ND','FD'] },
      { id: 'b', label: 'Vendredi 19 janvier', votes: 4, voters: ['JL','KR','PL','RB'] },
      { id: 'c', label: 'Vendredi 26 janvier', votes: 2, voters: ['AS','ND'] },
    ],
  },
  {
    id: 'poll-3',
    question: 'Qui apporte les boissons samedi ?',
    description: '6 packs d\'eau, 2 packs d\'isotonique. Volontaires ?',
    emoji: '💧',
    type: 'single',
    closes_at: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    author: { full_name: 'Pierre Lefebvre', position: 'Coach', avatarIdx: 8 },
    total_votes: 4,
    my_vote: null,
    options: [
      { id: 'a', label: 'Lucas Bernard', votes: 3, voters: ['AM','TP','HM'] },
      { id: 'b', label: 'Hugo Moreau', votes: 1, voters: ['LB'] },
      { id: 'c', label: 'Je suis dispo', votes: 0, voters: [] },
    ],
  },
  {
    id: 'poll-4',
    question: 'Horaire d\'entraînement préféré ?',
    description: 'Pour la prochaine saison.',
    emoji: '⏰',
    type: 'single',
    closes_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    author: { full_name: 'Alexandre Martin', position: 'Capitaine', avatarIdx: 1 },
    total_votes: 12,
    my_vote: 'b',
    closed: true,
    options: [
      { id: 'a', label: 'Mardi 19h', votes: 4, voters: ['AM','LB','TP','HM'] },
      { id: 'b', label: 'Mercredi 20h', votes: 7, voters: ['ML','AS','ND','PL','JL','KR','FD'] },
      { id: 'c', label: 'Jeudi 19h30', votes: 1, voters: ['RB'] },
    ],
  },
]

export const mockCarpools = {
  'evt-3': {
    seatsOffered: 9,
    seatsTaken: 6,
    drivers: [
      {
        id: 'd1',
        driver: { full_name: 'Lucas Bernard', avatarIdx: 2 },
        departure: 'Place de la République',
        time: '13:00',
        seats: 4,
        passengers: [
          { full_name: 'Florian David', avatarIdx: 5 },
          { full_name: 'Hugo Moreau', avatarIdx: 4 },
          { full_name: 'Maxime Laurent', avatarIdx: 6 },
        ],
      },
      {
        id: 'd2',
        driver: { full_name: 'Pierre Lefebvre', avatarIdx: 8 },
        departure: 'Métro Châtelet',
        time: '13:15',
        seats: 3,
        passengers: [
          { full_name: 'Antoine Simon', avatarIdx: 7 },
          { full_name: 'Nicolas Dubois', avatarIdx: 3 },
        ],
      },
      {
        id: 'd3',
        driver: { full_name: 'Alexandre Martin', avatarIdx: 1 },
        departure: 'Gare du Nord',
        time: '13:30',
        seats: 2,
        passengers: [
          { full_name: 'Thomas Petit', avatarIdx: 4 },
        ],
      },
    ],
    waiting: [
      { full_name: 'Romain Bertrand', avatarIdx: 3 },
    ],
  },
}

export const mockMvpVotes = {
  'evt-4': {
    isOpen: true,
    closesAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    totalVotes: 8,
    myVote: null,
    candidates: [
      { id: '5', name: 'Maxime Laurent', votes: 4, position: 'Milieu', jersey: 10, reason: 'Doublé décisif' },
      { id: '6', name: 'Antoine Simon', votes: 3, position: 'Attaquant', jersey: 9, reason: 'But + assist' },
      { id: '1', name: 'Alexandre Martin', votes: 1, position: 'Gardien', jersey: 1, reason: 'Arrêt sur penalty' },
    ],
  },
}

export const mockTeamFund = {
  balance: 247.50,
  monthlyContribution: 5,
  recentTransactions: [
    { id: 't1', label: 'Cotisation janvier', amount: 60, type: 'in', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 't2', label: 'Maillots flocage', amount: -85, type: 'out', date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 't3', label: 'Boissons match dom.', amount: -22.50, type: 'out', date: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString() },
  ],
}

export const mockMvpHistory = [
  { eventTitle: 'vs AS Vincennes', date: '15 déc.', mvp: { name: 'Antoine Simon', jersey: 9 }, votes: 9 },
  { eventTitle: 'vs FC Boulogne', date: '8 déc.', mvp: { name: 'Maxime Laurent', jersey: 10 }, votes: 7 },
  { eventTitle: 'vs Olympique 95', date: '1 déc.', mvp: { name: 'Alexandre Martin', jersey: 1 }, votes: 11 },
]
