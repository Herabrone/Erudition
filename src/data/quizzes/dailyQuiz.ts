export type QuizCategory = 'Planets' | 'Stars' | 'Deep Space' | 'Physics'
export type QuizDifficulty = 'easy' | 'medium' | 'hard'

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  answerIndex: number
  explanation: string
  difficulty: QuizDifficulty
  category: QuizCategory
  xpReward: number
  streakEligible: boolean
}

const xp = (d: QuizDifficulty) => (d === 'easy' ? 5 : d === 'medium' ? 10 : 15)

const q = (
  id: string,
  question: string,
  options: string[],
  answerIndex: number,
  explanation: string,
  difficulty: QuizDifficulty,
  category: QuizCategory,
): QuizQuestion => ({
  id,
  question,
  options,
  answerIndex,
  explanation,
  difficulty,
  category,
  xpReward: xp(difficulty),
  streakEligible: true,
})

export const QUIZ_BANK: QuizQuestion[] = [
  q('q01', 'Which planet has the largest mass in our solar system?',
    ['Saturn', 'Jupiter', 'Neptune', 'Earth'], 1,
    'Jupiter is more than twice as massive as all the other planets combined.', 'easy', 'Planets'),
  q('q02', 'What is the name of our galaxy?',
    ['Andromeda', 'Milky Way', 'Triangulum', 'Centaurus A'], 1,
    'We live in the Milky Way — a barred spiral galaxy about 100,000 light-years across.', 'easy', 'Deep Space'),
  q('q03', 'A light-year is a measure of…',
    ['Time', 'Distance', 'Brightness', 'Mass'], 1,
    'A light-year is the distance light travels in a year — about 9.46 trillion km.', 'easy', 'Physics'),
  q('q04', 'Which star is closest to Earth?',
    ['Proxima Centauri', 'Sirius', 'The Sun', 'Alpha Centauri A'], 2,
    'The Sun is a star! It just happens to be much closer than the others.', 'easy', 'Stars'),
  q('q05', 'What causes the phases of the Moon?',
    ["Earth's shadow", 'Changing Moon-Sun geometry', "The Moon's rotation", 'Atmospheric distortion'], 1,
    'Phases are determined by the angle between the Sun, Earth, and Moon — not by shadows.', 'medium', 'Planets'),
  q('q06', 'A nebula is primarily made of…',
    ['Solid rock', 'Hydrogen gas and dust', 'Plasma stars', 'Dark matter'], 1,
    'Most nebulae are clouds of hydrogen and helium gas, mixed with cosmic dust.', 'easy', 'Deep Space'),
  q('q07', 'Which of these is NOT a type of galaxy?',
    ['Spiral', 'Elliptical', 'Irregular', 'Helical'], 3,
    'Galaxies are classified as spiral, elliptical, or irregular. "Helical" is not a category.', 'medium', 'Deep Space'),
  q('q08', 'What is the boundary around a black hole called?',
    ['Singularity', 'Event horizon', 'Schwarzschild zone', 'Photosphere'], 1,
    'The event horizon is the point of no return — once crossed, nothing escapes.', 'medium', 'Physics'),
  q('q09', 'How long does light from the Sun take to reach Earth?',
    ['Instantly', 'About 8 minutes', 'About 1 hour', 'About 1 day'], 1,
    'Light takes roughly 8 minutes 20 seconds — meaning we see the Sun as it was 8 minutes ago.', 'easy', 'Physics'),
  q('q10', 'Which planet has the most moons (as of 2024)?',
    ['Jupiter', 'Saturn', 'Uranus', 'Neptune'], 1,
    'Saturn took the lead with over 140 confirmed moons after recent discoveries.', 'hard', 'Planets'),
  q('q11', 'What is a "main sequence" star?',
    ['A star fusing hydrogen into helium', 'A star that has exploded', 'A binary star', 'A young protostar'], 0,
    'Main sequence stars (like our Sun) fuse hydrogen into helium in their cores.', 'medium', 'Stars'),
  q('q12', 'Saturn\'s rings are mostly made of…',
    ['Rock', 'Ice', 'Gas', 'Iron'], 1,
    'Saturn\'s rings are over 95% water ice, with a sprinkling of rocky particles.', 'easy', 'Planets'),
  q('q13', 'The "Big Bang" theory describes…',
    ['A massive supernova', 'The expansion of the universe from a hot dense state', 'The collision of galaxies', 'The death of the first star'], 1,
    'It describes how the universe expanded from an extremely hot, dense early state — not an explosion in space, but an expansion of space itself.', 'medium', 'Physics'),
  q('q14', 'Which constellation contains the bright star Betelgeuse?',
    ['Cassiopeia', 'Orion', 'Lyra', 'Scorpius'], 1,
    'Betelgeuse is the red giant on Orion\'s shoulder — visibly orange to the naked eye.', 'medium', 'Stars'),
  q('q15', 'What is the closest galaxy to the Milky Way?',
    ['Andromeda', 'Triangulum', 'Large Magellanic Cloud', 'Whirlpool'], 2,
    'The Large Magellanic Cloud is a satellite galaxy of the Milky Way at ~163,000 light-years.', 'hard', 'Deep Space'),
  q('q16', 'What gives Mars its reddish color?',
    ['Volcanic ash', 'Iron oxide (rust)', 'Frozen methane', 'Red algae'], 1,
    'Iron oxide on the Martian surface — literally rust — gives the planet its color.', 'easy', 'Planets'),
  q('q17', 'A pulsar is a type of…',
    ['Black hole', 'Rapidly rotating neutron star', 'Variable star', 'Brown dwarf'], 1,
    'Pulsars are spinning neutron stars whose beamed radiation we see as pulses.', 'hard', 'Stars'),
  q('q18', 'How is a "shooting star" different from a star?',
    ['It\'s a much closer star', 'It\'s a meteor — a bit of rock burning up in the atmosphere', 'It\'s a fast-moving comet', 'It\'s an exploding star'], 1,
    'Shooting stars are meteors: small bits of debris vaporizing in our atmosphere.', 'easy', 'Physics'),
  q('q19', 'Which planet rotates on its side (axial tilt ~98°)?',
    ['Venus', 'Uranus', 'Neptune', 'Saturn'], 1,
    'Uranus has an extreme axial tilt — it rolls around the Sun rather than spinning upright.', 'medium', 'Planets'),
  q('q20', 'What is dark matter?',
    ['Burnt-out stars', 'Matter that emits no light but has gravitational effects', 'Antimatter', 'Black holes'], 1,
    'Dark matter is invisible to light but its gravity shapes galaxies and large-scale structure.', 'hard', 'Physics'),
  q('q21', 'Which is hotter: a blue star or a red star?',
    ['Blue', 'Red', 'They\'re equal', 'Depends on size'], 0,
    'Blue stars are hotter (~10,000–40,000 K). Red stars are cooler (~3,000–4,000 K).', 'medium', 'Stars'),
  q('q22', 'How many planets are in our solar system?',
    ['7', '8', '9', '10'], 1,
    'Eight: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. Pluto was reclassified in 2006.', 'easy', 'Planets'),
  q('q23', 'A supernova is the explosion of…',
    ['A planet', 'A massive star at the end of its life', 'A black hole', 'A galaxy'], 1,
    'Supernovae mark the death of massive stars — and forge the heaviest elements.', 'medium', 'Stars'),
  q('q24', 'Which is the largest known volcano in our solar system?',
    ['Mauna Kea', 'Mount Everest', 'Olympus Mons (Mars)', 'Loki Patera (Io)'], 2,
    'Olympus Mons on Mars stands ~22 km tall — about 2.5× the height of Mount Everest.', 'hard', 'Planets'),
  q('q25', 'What is the cosmic microwave background?',
    ['Light from distant galaxies', 'Leftover radiation from the early universe', 'Heat from the Sun', 'Reflections from the Moon'], 1,
    'The CMB is the afterglow of the early universe — the oldest light we can detect.', 'hard', 'Physics'),
]

function dayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0)
  const diff = date.getTime() - start.getTime()
  return Math.floor(diff / 86400000)
}

/**
 * Deterministically pick 5 distinct questions for a given date.
 * Same date → same set every time, regardless of timezone within the day.
 */
export function getDailyQuestions(date: Date = new Date()): QuizQuestion[] {
  const seed = dayOfYear(date) + date.getFullYear() * 366
  const picked: QuizQuestion[] = []
  const used = new Set<string>()
  let i = 0
  while (picked.length < 5 && i < QUIZ_BANK.length * 2) {
    const idx = (seed * 31 + i * 7) % QUIZ_BANK.length
    const candidate = QUIZ_BANK[idx]
    if (!used.has(candidate.id)) {
      used.add(candidate.id)
      picked.push(candidate)
    }
    i++
  }
  return picked
}

export function todayKey(date: Date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}
