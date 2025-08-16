import Link from 'next/link'

const topBlogs = [
  {
    id: 'aicrm-1',
    title: 'AI CRM Revolution: Transforming Customer Relationships',
    excerpt: 'Discover how artificial intelligence is revolutionizing customer relationship management and boosting business efficiency.',
    category: 'AI CRM',
    image: '/api/placeholder/400/250',
    href: '/blogs/AiCrm/AICRM2'
  },
  {
    id: 'food-1',
    title: 'Culinary Adventures: Exploring Global Cuisines',
    excerpt: 'Embark on a journey through the world\'s most fascinating culinary traditions and flavors.',
    category: 'Food',
    image: '/api/placeholder/400/250',
    href: '/blogs/Food/Food1'
  },
  {
    id: 'aicrm-2',
    title: 'Smart Analytics: Data-Driven Customer Insights',
    excerpt: 'Learn how AI-powered analytics provide deep insights into customer behavior and preferences.',
    category: 'AI CRM',
    image: '/api/placeholder/400/250',
    href: '/blogs/AiCrm/AICRM2'
  }
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Welcome to Our Blog Collection
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Explore insightful articles about AI CRM innovations and culinary delights.
            Discover the latest trends and expert insights in both technology and food.
          </p>

        </div>
      </section>

      {/* Top 3 Blogs Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Blogs
            </h2>
            <p className="text-lg text-gray-600">
              Our top picks for you to explore
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {topBlogs.map((blog) => (
              <div key={blog.id} className="card group">
                <div className="aspect-w-16 aspect-h-9 mb-4">
                  <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500 text-sm">Blog Image</span>
                  </div>
                </div>
                <div className="mb-4">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {blog.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>
                <Link
                  href={blog.href}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  Read More
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/blogs" className="btn-primary">
              View All Blogs
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
