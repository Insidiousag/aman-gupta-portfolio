import { CodingProfile } from '@/types/portfolio';

/**
 * Verified competitive programming snapshots.
 * Structured as an extensible array so additional platforms (e.g., CodeChef)
 * can be appended cleanly once verified profiles and ratings are provided.
 */
export const CODING_PROFILES: CodingProfile[] = [
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: 'aman_401238',
    rankTitle: 'Knight',
    maxRating: 1875,
    problemsSolved: '800+',
    highlights: ['Top 5% Worldwide', 'Max Rating 1875', '800+ Problems Solved'],
    profileUrl: 'https://leetcode.com/u/aman_401238/',
    accent: 'amber',
    ratingNote: 'Verified snapshot figure',
  },
  {
    id: 'codeforces',
    platform: 'Codeforces',
    handle: 'Aman_g192',
    rankTitle: 'Pupil',
    maxRating: 1282,
    problemsSolved: '250+',
    highlights: ['Rank 1575 in Codeforces Round 1103', 'Max Rating 1282', '250+ Problems Solved'],
    profileUrl: 'https://codeforces.com/profile/Aman_g192',
    accent: 'cyan',
    ratingNote: 'Verified snapshot figure',
  },
];
