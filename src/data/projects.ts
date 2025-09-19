export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: string[];
  url: string;
  image: string;
  badge?: 'new' | 'featured';
}

export const projects: Project[] = [
  {
    id: 'daley-organics',
    title: 'Daley Organics',
    description: 'Main website for organic products and sustainable farming solutions with integrated e-commerce.',
    technologies: ['E-commerce', 'Organic', 'Sustainability'],
    category: ['business', 'local'],
    url: 'https://daleyorganics.com/',
    image: 'https://codahosted.io/docs/VPX0BAm4i9/blobs/bl-LiGEn--8zo/8a1c09d925ee475f4ed94802ac9c065f006fe25c72f10269f3aaaa307db51290ec977638574c1e4e32322a298fefab459f702e62385a4d4bd0d94d19a3b778ede1ce6197530dce9c3e3c433fa4f0a0c2399fec3c3c3e7a3578b076cac31a5501650e97c7',
    badge: 'featured'
  },
  {
    id: 'daley-organics-blog',
    title: 'Daley Organics Blog',
    description: 'Knowledge hub for organic farming tips and sustainable living practices.',
    technologies: ['Blog', 'Education', 'Organic'],
    category: ['business', 'local'],
    url: 'http://daleyorganicsblog.ceo-a53.workers.dev/#home',
    image: 'https://codahosted.io/docs/VPX0BAm4i9/blobs/bl-Fnv3auEZrH/b4f966716e84e91f86eb03f689a6f5fdced19c1109f7a46924938a5219c58d849320f7f3b7e5d649942c97881f92753ae775d93c442dc6bced7ea45f3ab4e801f0700f110fb774f201020ffe561fbd9cdb89f9c64ea079481f7b030e0313b53144ddf7d9'
  },
  {
    id: 'matt-weaver-realty',
    title: 'Matt Weaver Real Estate',
    description: 'Professional real estate showcase featuring property listings and agent credentials.',
    technologies: ['Real Estate', 'Professional', 'Showcase'],
    category: ['business', 'local'],
    url: 'https://matt-weaver-realty-showcase.lovable.app/',
    image: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 400 250\'%3E%3Crect width=\'400\' height=\'250\' fill=\'%23364458\'/%3E%3Cg fill=\'%23F4D03F\'%3E%3Ccircle cx=\'320\' cy=\'70\' r=\'30\' fill=\'%23fff\'/%3E%3Crect x=\'290\' y=\'50\' width=\'60\' height=\'40\' rx=\'20\' fill=\'%23fff\'/%3E%3C/g%3E%3Ctext x=\'40\' y=\'80\' font-family=\'Arial\' font-size=\'28\' font-weight=\'bold\' fill=\'%23F4D03F\'%3EMatt Weaver%3C/text%3E%3Ctext x=\'40\' y=\'105\' font-family=\'Arial\' font-size=\'14\' fill=\'%23fff\'%3EReal Estate Professional%3C/text%3E%3Ctext x=\'40\' y=\'140\' font-family=\'Arial\' font-size=\'12\' fill=\'%23ccc\'%3E500+ Homes Sold%3C/text%3E%3Ctext x=\'40\' y=\'160\' font-family=\'Arial\' font-size=\'12\' fill=\'%23ccc\'%3E15+ Years Experience%3C/text%3E%3Ctext x=\'40\' y=\'180\' font-family=\'Arial\' font-size=\'12\' fill=\'%23ccc\'%3E98%25 Client Satisfaction%3C/text%3E%3Crect x=\'40\' y=\'200\' width=\'120\' height=\'30\' rx=\'4\' fill=\'%23F4D03F\'/%3E%3Ctext x=\'100\' y=\'220\' font-family=\'Arial\' font-size=\'12\' font-weight=\'bold\' fill=\'%23364458\' text-anchor=\'middle\'%3EFree Consultation%3C/text%3E%3C/svg%3E'
  },
  {
    id: 'bill-generator',
    title: 'Professional Bill Generator',
    description: 'Advanced invoice generator with multiple templates, currency support, and PDF export functionality.',
    technologies: ['Invoice', 'PDF Generation', 'Business Tools'],
    category: ['tools'],
    url: 'https://invoice-template-pdf.lovable.app/',
    image: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 400 250\'%3E%3Crect width=\'400\' height=\'250\' fill=\'%23f8f9fa\'/%3E%3Crect x=\'30\' y=\'30\' width=\'340\' height=\'190\' rx=\'8\' fill=\'%23fff\' stroke=\'%23e9ecef\' stroke-width=\'2\'/%3E%3Ctext x=\'50\' y=\'60\' font-family=\'Arial\' font-size=\'24\' font-weight=\'bold\' fill=\'%23333\'%3EBill Generator%3C/text%3E%3Crect x=\'50\' y=\'80\' width=\'100\' height=\'20\' rx=\'4\' fill=\'%23e9ecef\'/%3E%3Crect x=\'170\' y=\'80\' width=\'80\' height=\'20\' rx=\'4\' fill=\'%23e9ecef\'/%3E%3Crect x=\'50\' y=\'110\' width=\'300\' height=\'15\' rx=\'3\' fill=\'%23f8f9fa\'/%3E%3Crect x=\'50\' y=\'130\' width=\'250\' height=\'15\' rx=\'3\' fill=\'%23f8f9fa\'/%3E%3Crect x=\'50\' y=\'150\' width=\'280\' height=\'15\' rx=\'3\' fill=\'%23f8f9fa\'/%3E%3Ctext x=\'280\' y=\'200\' font-family=\'Arial\' font-size=\'16\' font-weight=\'bold\' fill=\'%2300ff88\'%3ETotal: $0.00%3C/text%3E%3Crect x=\'280\' y=\'180\' width=\'70\' height=\'2\' fill=\'%2300ff88\'/%3E%3C/svg%3E',
    badge: 'new'
  },
  {
    id: 'systems-architect',
    title: 'Systems Architect Portfolio',
    description: 'Professional showcase for Mike Schlottig featuring agentic infrastructure and specialized autonomous teams.',
    technologies: ['AI Systems', 'Architecture', 'Professional'],
    category: ['ai'],
    url: 'https://leverage-agentic-flow.lovable.app/',
    image: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 400 250\'%3E%3Cdefs%3E%3ClinearGradient id=\'space\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%23667eea\'/%3E%3Cstop offset=\'100%25\' style=\'stop-color:%23764ba2\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\'400\' height=\'250\' fill=\'url(%23space)\'/%3E%3Ccircle cx=\'100\' cy=\'100\' r=\'40\' fill=\'%23fff\' opacity=\'0.9\'/%3E%3Ccircle cx=\'300\' cy=\'150\' r=\'35\' fill=\'%23fff\' opacity=\'0.8\'/%3E%3Ctext x=\'50\' y=\'60\' font-family=\'Arial\' font-size=\'16\' font-weight=\'bold\' fill=\'%23F4D03F\'%3ESystems Architect • Anthropic Certified%3C/text%3E%3Ctext x=\'50\' y=\'190\' font-family=\'Arial\' font-size=\'28\' font-weight=\'bold\' fill=\'%23fff\'%3EMike Schlottig%3C/text%3E%3Ctext x=\'50\' y=\'210\' font-family=\'Arial\' font-size=\'12\' fill=\'%23ccc\'%3EAgentic Infrastructure Solutions%3C/text%3E%3C/svg%3E',
    badge: 'featured'
  },
  {
    id: 'grants-pass-vibes',
    title: 'Grants Pass Vibes',
    description: 'Local tourism and community website showcasing the natural beauty and outdoor adventures of Grants Pass, Oregon.',
    technologies: ['Tourism', 'Local Community', 'Oregon'],
    category: ['local'],
    url: 'https://preview--grants-pass-vibes.lovable.app/',
    image: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 400 250\'%3E%3Cdefs%3E%3ClinearGradient id=\'nature\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%2300bcd4\'/%3E%3Cstop offset=\'100%25\' style=\'stop-color:%2326a69a\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\'400\' height=\'250\' fill=\'url(%23nature)\'/%3E%3Ctext x=\'200\' y=\'80\' font-family=\'Arial\' font-size=\'32\' font-weight=\'bold\' fill=\'%23fff\' text-anchor=\'middle\'%3EWelcome to%3C/text%3E%3Ctext x=\'200\' y=\'120\' font-family=\'Arial\' font-size=\'40\' font-weight=\'bold\' fill=\'%23FF6B35\' text-anchor=\'middle\'%3EGrants Pass, Oregon%3C/text%3E%3Ctext x=\'200\' y=\'160\' font-family=\'Arial\' font-size=\'14\' fill=\'%23fff\' text-anchor=\'middle\' opacity=\'0.9\'%3EDiscover natural beauty and outdoor adventures%3C/text%3E%3Crect x=\'150\' y=\'180\' width=\'100\' height=\'30\' rx=\'15\' fill=\'%23FF6B35\'/%3E%3Ctext x=\'200\' y=\'200\' font-family=\'Arial\' font-size=\'12\' font-weight=\'bold\' fill=\'%23fff\' text-anchor=\'middle\'%3EExplore Grants Pass%3C/text%3E%3C/svg%3E'
  },
  {
    id: 'leverage-second-brain',
    title: 'LEVERAGE Second Brain',
    description: 'Personal AI engine for managing notes, bookmarks, inspirations, and knowledge in a private, intelligent system.',
    technologies: ['AI Assistant', 'Knowledge Management', 'Personal Productivity'],
    category: ['ai', 'tools'],
    url: 'https://leverage-second-brain.lovable.app/',
    image: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 400 250\'%3E%3Crect width=\'400\' height=\'250\' fill=\'%23141B2D\'/%3E%3Ctext x=\'200\' y=\'60\' font-family=\'Arial\' font-size=\'24\' font-weight=\'bold\' fill=\'%234A90E2\' text-anchor=\'middle\'%3EYour Personal AI Engine%3C/text%3E%3Ctext x=\'200\' y=\'85\' font-family=\'Arial\' font-size=\'12\' fill=\'%23999\' text-anchor=\'middle\'%3EAll your notes, bookmarks, and inspirations%3C/text%3E%3Ctext x=\'200\' y=\'100\' font-family=\'Arial\' font-size=\'12\' fill=\'%23999\' text-anchor=\'middle\'%3Ein one private second brain%3C/text%3E%3Ccircle cx=\'200\' cy=\'140\' r=\'30\' fill=\'none\' stroke=\'%234A90E2\' stroke-width=\'2\'/%3E%3Ccircle cx=\'200\' cy=\'140\' r=\'15\' fill=\'%234A90E2\' opacity=\'0.3\'/%3E%3Crect x=\'120\' y=\'120\' width=\'20\' height=\'15\' rx=\'3\' fill=\'%234A90E2\' opacity=\'0.6\'/%3E%3Crect x=\'260\' y=\'130\' width=\'15\' height=\'20\' rx=\'3\' fill=\'%234A90E2\' opacity=\'0.6\'/%3E%3Crect x=\'180\' y=\'95\' width=\'15\' height=\'15\' rx=\'3\' fill=\'%234A90E2\' opacity=\'0.4\'/%3E%3Crect x=\'205\' y=\'180\' width=\'20\' height=\'15\' rx=\'3\' fill=\'%234A90E2\' opacity=\'0.5\'/%3E%3C/svg%3E',
    badge: 'new'
  },
  {
    id: 'oregon-smb-directory',
    title: 'Oregon SMB Directory',
    description: 'Comprehensive business directory for small and medium businesses in Oregon.',
    technologies: ['Web Design', 'Directory', 'Business'],
    category: ['business', 'local'],
    url: 'https://oregonsmbdirectory.com/',
    image: 'https://codahosted.io/docs/VPX0BAm4i9/blobs/bl-5tlAeARkSk/7c3334e015b527a9cfc480aea4a26802a242698f7fe9d305f1c851b883d39542ec23eed818328776f090f6406e468801623f5036454b2a5bc533ddbf455d6f77f569755eaeca2984bd1580c214b65e53fc19252f8b49c551c2082dfe451fce866591e6c2'
  },
  {
    id: 'leverage-ai-master',
    title: 'Leverage AI Master Website',
    description: 'Main portfolio website showcasing AI solutions and services.',
    technologies: ['AI', 'Portfolio', 'Web Development'],
    category: ['ai', 'business'],
    url: 'https://master.leverageai-website.pages.dev/',
    image: 'https://codahosted.io/docs/VPX0BAm4i9/blobs/bl-uS0GKXeGCm/623c8b696b50733c24185298621c8427e6272b490306c2e9988c67a5a0b633118cececb44f4819b83a8c297914f5b527b05acafa2da06300c768e09f8430bb642aa87a9a82ad6712d35f12695051ffef24f9b19174c18d9c76ae363f24d43d6da90778ef'
  },
  {
    id: 'medford-bud-watch',
    title: 'Medford Bud Watch',
    description: 'Cannabis tracking and information platform for Medford area.',
    technologies: ['Cannabis', 'Tracking', 'Local'],
    category: ['local', 'tools'],
    url: 'https://medford-bud-watch.lovable.app/',
    image: 'https://codahosted.io/docs/VPX0BAm4i9/blobs/bl-wWeTrQv1bk/b325e3420b44bfc4342b3870005261a0e3a298662ac114323d17885b311a2637f468c66e38aea5bb4a5aae63cf0fc7a2abc8b6656ab4a6c0064b63704dce41596dc85d87fb93a13371cdcf50755e64234b16b8576ab1253ef9370ce2486bab8035088042'
  },
  {
    id: 'turn-based-chess',
    title: 'Turn Based Chess Duel',
    description: 'Interactive chess game with turn-based gameplay mechanics.',
    technologies: ['Games', 'Chess', 'Interactive'],
    category: ['tools'],
    url: 'https://turn-based-chess-duel-019.lovable.app/',
    image: 'https://codahosted.io/docs/VPX0BAm4i9/blobs/bl-nSP8E_oeok/a5c4bcd88aab31f1c29a6a6d1880bf52704d00c2aba20bd0cab03e94f71f518a777e8fee4ec2898a77ab2a350eaeadebc8e7e5a60049e3e80cf893cd1a9f6d2872cba0065e80ca5aee96ebcbc0c960866d434545bc487f0fb464f5ed98a71d3c22b5e98f'
  },
  {
    id: 'specwise-ai-code',
    title: 'Specwise AI Code',
    description: 'AI-powered code generation and specification tool for developers.',
    technologies: ['AI', 'Code Generation', 'Development'],
    category: ['ai', 'tools'],
    url: 'https://specwise-ai-code.lovable.app/',
    image: 'https://codahosted.io/docs/VPX0BAm4i9/blobs/bl-I9h0hmce2m/01857d8766115978bdc581a4371eee12d069dbec787d0c88d7b2e206c923b0d11a9344a87df73a87fe47ffcd82faa13944f992e0b5f3aba91827bd0bf420f5fd379f05a131ef04d0761e7c7b3dfc84333e9b2ddf3109b815990e1faca55e06d6619a5b9d'
  },
  {
    id: 'gold-hill-visions',
    title: 'Gold Hill Visions',
    description: 'Showcase of Gold Hill outdoor recreation with links to hikes, rafting, and our local business directory.',
    technologies: ['Lucide-React', 'Tailwind', 'TypeScript', 'Vite'],
    category: ['local', 'business'],
    url: 'https://golden-hill-visions.lovable.app/',
    image: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 400 250\'%3E%3Cdefs%3E%3ClinearGradient id=\'mountains\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%2387CEEB\'/%3E%3Cstop offset=\'100%25\' style=\'stop-color:%232E8B57\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\'400\' height=\'250\' fill=\'url(%23mountains)\'/%3E%3Cpolygon points=\'0,180 80,120 160,140 240,100 320,130 400,110 400,250 0,250\' fill=\'%23228B22\' opacity=\'0.8\'/%3E%3Cpolygon points=\'60,200 140,140 220,160 300,120 380,140 400,135 400,250 0,250\' fill=\'%2332CD32\' opacity=\'0.6\'/%3E%3Ccircle cx=\'350\' cy=\'50\' r=\'25\' fill=\'%23FFD700\' opacity=\'0.9\'/%3E%3Ctext x=\'200\' y=\'80\' font-family=\'Arial\' font-size=\'24\' font-weight=\'bold\' fill=\'%23fff\' text-anchor=\'middle\'%3EDiscover Gold Hill%3C/text%3E%3Ctext x=\'200\' y=\'100\' font-family=\'Arial\' font-size=\'16\' fill=\'%23fff\' text-anchor=\'middle\'%3EOregon%3C/text%3E%3Ctext x=\'200\' y=\'130\' font-family=\'Arial\' font-size=\'12\' fill=\'%23fff\' text-anchor=\'middle\' opacity=\'0.9\'%3EOutdoor Adventures %26 Local Business%3C/text%3E%3Crect x=\'150\' y=\'150\' width=\'100\' height=\'25\' rx=\'12\' fill=\'%23333\' opacity=\'0.8\'/%3E%3Ctext x=\'200\' y=\'167\' font-family=\'Arial\' font-size=\'10\' font-weight=\'bold\' fill=\'%23fff\' text-anchor=\'middle\'%3EExplore Gold Hill%3C/text%3E%3C/svg%3E',
    badge: 'new'
  },
  {
    id: 'oregon-wonder-guide',
    title: 'Oregon Wonder Guide',
    description: 'Oregon outdoor showcase and business development opportunities, serving as a gateway to oregonsmbdirectory.com.',
    technologies: ['Tourism', 'Business Development', 'Oregon', 'Gateway'],
    category: ['local', 'business'],
    url: 'https://oregon-wonder-guide.lovable.app/',
    image: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 400 250\'%3E%3Cdefs%3E%3ClinearGradient id=\'wilderness\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%234682B4\'/%3E%3Cstop offset=\'50%25\' style=\'stop-color:%236B8E23\'/%3E%3Cstop offset=\'100%25\' style=\'stop-color:%23228B22\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\'400\' height=\'250\' fill=\'url(%23wilderness)\'/%3E%3Cpolygon points=\'0,150 100,80 200,100 300,60 400,90 400,250 0,250\' fill=\'%23556B2F\' opacity=\'0.9\'/%3E%3Cpolygon points=\'50,180 150,120 250,140 350,100 400,120 400,250 0,250\' fill=\'%236B8E23\' opacity=\'0.7\'/%3E%3Cpolygon points=\'320,60 340,40 360,60 340,80\' fill=\'%23D2B48C\'/%3E%3Cpolygon points=\'180,100 200,70 220,100 200,120\' fill=\'%23D2B48C\'/%3E%3Cpolygon points=\'80,80 100,50 120,80 100,100\' fill=\'%23D2B48C\'/%3E%3Ctext x=\'200\' y=\'60\' font-family=\'Arial\' font-size=\'20\' font-weight=\'bold\' fill=\'%23fff\' text-anchor=\'middle\'%3EOregon\'s Wonder Guide%3C/text%3E%3Ctext x=\'200\' y=\'85\' font-family=\'Arial\' font-size=\'11\' fill=\'%23fff\' text-anchor=\'middle\' opacity=\'0.9\'%3EPristine Beauty %26 Untamed Wilderness%3C/text%3E%3Crect x=\'50\' y=\'200\' width=\'80\' height=\'20\' rx=\'10\' fill=\'rgba(255,255,255,0.2)\' stroke=\'%23fff\'/%3E%3Ctext x=\'90\' y=\'213\' font-family=\'Arial\' font-size=\'9\' fill=\'%23fff\' text-anchor=\'middle\'%3ESee Development%3C/text%3E%3Crect x=\'150\' y=\'200\' width=\'80\' height=\'20\' rx=\'10\' fill=\'%232E8B57\'/%3E%3Ctext x=\'190\' y=\'213\' font-family=\'Arial\' font-size=\'9\' font-weight=\'bold\' fill=\'%23fff\' text-anchor=\'middle\'%3EExplore Oregon%3C/text%3E%3C/svg%3E',
    badge: 'featured'
  },
];

export const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'business', label: 'Business Sites' },
  { id: 'ai', label: 'AI Applications' },
  { id: 'tools', label: 'Development Tools' },
  { id: 'local', label: 'Local Business' },
];