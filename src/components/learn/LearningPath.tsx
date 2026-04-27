import { getPostsByCategory } from '@/lib/content'
import { LearningCategory } from './LearningCategory'

export function LearningPath() {
  return (
    <div className="flex flex-col gap-20">
      <LearningCategory
        title="Start Here"
        description="If you're brand new to looking up, these are the foundations."
        posts={getPostsByCategory('Start Here')}
      />
      <LearningCategory
        title="Deep Space"
        description="Out past the planets — nebulae, galaxies, and the strange things in between."
        posts={getPostsByCategory('Deep Space')}
      />
      <LearningCategory
        title="Physics of Space"
        description="The rules the universe follows when you aren't watching."
        posts={getPostsByCategory('Physics of Space')}
      />
    </div>
  )
}
