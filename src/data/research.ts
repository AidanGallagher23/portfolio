import type { Entry } from '../types'

/**
 * Physics research entries. Add a new object to this array to add a
 * new research project — no layout changes needed.
 */
export const research: Entry[] = [
  {
    id: 'scalesim',
    title: 'SCALESim',
    subtitle: 'Simulator for the SCALES exoplanet spectroscopy instrument',
    summary:
      'End-to-end instrument simulator for SCALES (Slicer Combined with ' +
      'Array of Lenslets for Exoplanet Spectroscopy) at W. M. Keck Observatory.',
    body: [
      'REPLACE ME — abstract/summary: what SCALESim models (optical path, ' +
        'detector effects, lenslet IFU, low/med-res modes), why simulation ' +
        'matters for instrument development, and what questions your work ' +
        'answers.',
      'REPLACE ME — your contribution: which subsystems you built or ' +
        'validated, what you measured, any results or figures worth ' +
        'highlighting.',
    ],
    role: 'REPLACE ME — e.g. Undergraduate researcher: implemented X, validated Y',
    status: 'active',
    dates: 'REPLACE ME — e.g. Jan 2025 – present',
    tags: ['Python', 'NumPy', 'Astropy', 'Optical simulation', 'REPLACE ME'],
    meta: {
      Instrument: 'SCALES — W. M. Keck Observatory',
      'PI / Lab': 'REPLACE ME — advisor name, lab link below',
      Institution: 'University of San Diego',
    },
    links: [
      { label: 'GitHub repo', url: 'https://github.com/scalessim/scalessim' },
      { label: 'PI / lab site', url: 'https://REPLACE-ME.example.com' },
      { label: 'Poster (PDF)', url: '/REPLACE-ME-poster.pdf' },
    ],
    images: [
      {
        src: '/images/placeholder-figure.svg',
        alt: 'REPLACE ME — simulated SCALES data frame or PSF figure',
        caption: 'REPLACE ME — figure caption',
      },
    ],
    featured: true,
  },
  {
    id: 'future-project',
    title: 'REPLACE ME — next research project',
    summary:
      'REPLACE ME — one-line summary. Duplicate this object for each new ' +
      'research entry.',
    role: 'REPLACE ME',
    status: 'past',
    dates: 'REPLACE ME',
    tags: ['REPLACE ME'],
    links: [{ label: 'Paper', url: 'https://REPLACE-ME.example.com' }],
  },
]
