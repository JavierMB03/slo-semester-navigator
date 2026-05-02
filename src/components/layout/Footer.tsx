// Site footer with disclaimer and official links

import { OFFICIAL_LINKS } from '../../constants'

export const Footer = () => (
  <footer className="bg-gray-50 border-t border-gray-200 px-4 py-4 text-center text-xs text-gray-500">
    <p className="mb-1 font-medium text-gray-600">
      Built by Mustangs, for Mustangs 🐴
    </p>
    <p className="mb-1">
      KiroHacks 2026 · Unofficial student resource
    </p>
    <p>
      Always verify with{' '}
      <a href={OFFICIAL_LINKS.semesterConversion} target="_blank" rel="noopener noreferrer" className="text-[#1E4D2B] hover:underline">
        official Cal Poly sources
      </a>
    </p>
  </footer>
)
