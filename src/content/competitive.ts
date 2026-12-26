import type { Rating } from '../types'

/** Current ratings, from https://clist.by/coder/therealchainman/ (December 2026). Update by hand. */
export const ratings: Rating[] = [
  { platform: 'LeetCode', rating: 2300, contests: 196, href: 'https://leetcode.com/u/therealchainman/' },
  { platform: 'CodeChef', rating: 2001, contests: 8, href: 'https://www.codechef.com/users/realchainman' },
  { platform: 'Codeforces', rating: 1741, contests: 52, href: 'https://codeforces.com/profile/theRealChainman' },
  { platform: 'AtCoder', rating: 1274, contests: 48, href: 'https://atcoder.jp/users/therealchainman' },
]

export const solvedSummary = {
  count: '4,000+',
  text: 'algorithm problems solved and written up since 2021, across LeetCode, Codeforces, AtCoder, CSES, Advent of Code and more.',
  archive: 'https://github.com/Therealchainman/archive-cp',
}
