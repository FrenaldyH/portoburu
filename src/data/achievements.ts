/**
 * Achievements data (Competitions & Scholarships)
 *
 * Competitions, awards, and scholarships, newest first. Reuses the Experience shape:
 * role = what you achieved, org = who ran it, period = when.
 *
 * Sources
 *   ICPC        your ICPC ID record (linked in the entry): three Indonesia National Contest seasons in a row;
 *               photos in src/assets/photos/ICPC: team DFS (cut out of the official photo card)
 *               and the Regional opening at BINUS University, 28 to 30 Nov 2026. Both are cropped
 *               to landscape so they fill the 4:3 photo frame instead of losing top and bottom.
 *   Codeforces  official API (user.info, user.rating), Nov 2026: Specialist since Jun 2025, max 1415
 *   NPC   CV (Google Doc), Dec 2026
 *   BPI   LinkedIn, Honors & Awards; photos in src/assets/photos/AMN (Asrama Mahasiswa Nusantara)
 *
 * When the Regional results are out, add the final rank to the ICPC entry's `description` and one
 * line to its `highlights`.
 */
import { album } from '../photos'
import type { Experience } from '../types'

export const achievements: Experience[] = [
  {
    role: 'Regional Contestant, ICPC Asia Jakarta 2026',
    org: 'International Collegiate Programming Contest (ICPC)',
    period: '2026',
    description:
      'Qualified for the ICPC Asia Jakarta Regional by placing 30th with team DFS in the 2026 Indonesia National Contest.',
    highlights: [
      '2026 Indonesia National Contest: 30th place (team DFS)',
      '2025 Indonesia National Contest: 53rd place (team Bingung)',
      '2024 Indonesia National Contest: 57th place (team FSD)',
    ],
    link: 'https://icpc.global/ICPCID/H2I2ANG1YSVS',
    photos: album('ICPC', 'Team DFS from ITS and the opening of the ICPC Asia Jakarta Regional 2026 at BINUS University'),
  },
  {
    role: 'Specialist, max rating 1415',
    org: 'Codeforces (handle FrenH)',
    period: 'Jun 2025',
    description: 'Reached the Specialist rank in June 2025; 67 rated contests.',
    link: 'https://codeforces.com/profile/FrenH',
  },
  {
    role: 'Asrama Mahasiswa Nusantara Undergraduate Scholarship',
    org: 'Beasiswa Pendidikan Indonesia (BPI)',
    period: '2024',
    photos: album('AMN', 'Asrama Mahasiswa Nusantara scholarship community in Surabaya'),
  },
  {
    role: 'Finalist, Competitive Programming',
    org: 'Schematics National Programming Contest (NPC)',
    period: '2024',
  },
]
