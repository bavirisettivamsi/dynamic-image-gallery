// Image data used by the gallery. Files are stored in public/images.
const make = (id, file, title, category, description) => ({
  id,
  src: `/images/${file}.svg`,
  title,
  category,
  description,
})

export const images = [
  make(1, 'mountain-sunrise', 'Mountain Sunrise', 'Nature', 'First light over layered mountain ridges.'),
  make(2, 'forest-morning', 'Forest Morning', 'Nature', 'A calm pine forest under a soft sun.'),
  make(3, 'ocean-sunset', 'Ocean Sunset', 'Nature', 'The setting sun reflected on the sea.'),
  make(4, 'city-night', 'City Night', 'City', 'Lit windows beneath a starry sky.'),
  make(5, 'city-evening', 'City Evening', 'City', 'A warm skyline just before dark.'),
  make(6, 'river-bridge', 'River Bridge', 'City', 'A suspension bridge across a blue river.'),
  make(7, 'ringed-planet', 'Ringed Planet', 'Space', 'A gas giant circled by a bright ring.'),
  make(8, 'crescent-moon', 'Crescent Moon', 'Space', 'A crescent moon above dark hills.'),
  make(9, 'aurora-sky', 'Aurora Sky', 'Space', 'Northern lights moving across the night.'),
]

export const categories = ['All', ...new Set(images.map((image) => image.category))]
