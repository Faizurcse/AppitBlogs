'use client'

import { useState } from 'react'
import Link from 'next/link'

const allBlogs = [
  // AI CRM Blogs
  {
    id: 'aicrm-1',
    title: 'AI CRM Revolution: Transforming Customer Relationships',
    excerpt: 'Discover how artificial intelligence is revolutionizing customer relationship management and boosting business efficiency.',
    category: 'AI CRM',
    image: '/api/placeholder/400/250',
    href: '/blogs/AiCrm/AICRM1',
    slug: 'aicrm-1'
  },
  {
    id: 'aicrm-2',
    title: 'Smart Analytics: Data-Driven Customer Insights',
    excerpt: 'Learn how AI-powered analytics provide deep insights into customer behavior and preferences.',
    category: 'AI CRM',
    image: '/api/placeholder/400/250',
    href: '/blogs/AiCrm/AICRM2',
    slug: 'aicrm-2'
  },
  {
    id: 'aicrm-3',
    title: 'Automation in Customer Service: The Future is Now',
    excerpt: 'Explore how automation is reshaping customer service and improving response times.',
    category: 'AI CRM',
    image: '/api/placeholder/400/250',
    href: '/blogs/AiCrm/AICRM3',
    slug: 'aicrm-3'
  },
  {
    id: 'aicrm-4',
    title: 'Personalization at Scale: AI-Powered Customer Experiences',
    excerpt: 'How AI enables personalized customer experiences at scale without compromising quality.',
    category: 'AI CRM',
    image: '/api/placeholder/400/250',
    href: '/blogs/AiCrm/AICRM4',
    slug: 'aicrm-4'
  },
  {
    id: 'aicrm-5',
    title: 'Predictive Analytics: Forecasting Customer Needs',
    excerpt: 'Understanding and predicting customer needs before they even realize them.',
    category: 'AI CRM',
    image: '/api/placeholder/400/250',
    href: '/blogs/AiCrm/AICRM5',
    slug: 'aicrm-5'
  },

  // Food Blogs
  {
    id: 'food-1',
    title: 'Culinary Adventures: Exploring Global Cuisines',
    excerpt: 'Embark on a journey through the world\'s most fascinating culinary traditions and flavors.',
    category: 'Food',
    image: '/api/placeholder/400/250',
    href: '/blogs/Food/Food1',
    slug: 'food-1'
  },
  {
    id: 'food-2',
    title: 'Farm to Table: Sustainable Cooking Practices',
    excerpt: 'Learn about sustainable cooking practices and the farm-to-table movement.',
    category: 'Food',
    image: '/api/placeholder/400/250',
    href: '/blogs/Food/Food2',
    slug: 'food-2'
  },
  {
    id: 'food-3',
    title: 'Seasonal Ingredients: Cooking with Nature\'s Calendar',
    excerpt: 'Discover how to cook with seasonal ingredients for the best flavors and nutrition.',
    category: 'Food',
    image: '/api/placeholder/400/250',
    href: '/blogs/Food/Food3',
    slug: 'food-3'
  },
  {
    id: 'food-4',
    title: 'International Flavors: Spices and Herbs from Around the World',
    excerpt: 'Explore the diverse world of spices and herbs that bring international dishes to life.',
    category: 'Food',
    image: '/api/placeholder/400/250',
    href: 'blogs/Food/Food4',
    slug: 'food-4'
  },
  {
    id: 'food-5',
    title: 'Modern Plating: The Art of Food Presentation',
    excerpt: 'Master the art of food presentation and create Instagram-worthy dishes.',
    category: 'Food',
    image: '/api/placeholder/400/250',
    href: 'blogs/Food/Food5',
    slug: 'food-5'
  }
]

export default function BlogsPage() {
  const [filter, setFilter] = useState('all')

  const filteredBlogs = filter === 'all'
    ? allBlogs
    : allBlogs.filter(blog => {
      if (filter === 'aicrm') {
        return blog.category === 'AI CRM'
      } else if (filter === 'food') {
        return blog.category === 'Food'
      }
      return true
    })

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            All Blogs
          </h1>
          <p className="text-lg text-gray-600">
            Explore our collection of AI CRM and Food blogs
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12 space-x-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
          >
            All Blogs
          </button>
          <button
            onClick={() => setFilter('aicrm')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${filter === 'aicrm'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
          >
            AI CRM
          </button>
          <button
            onClick={() => setFilter('food')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${filter === 'food'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
          >
            Food
          </button>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((blog) => (
            <div key={blog.id} className="card group">
              <div className="aspect-w-16 aspect-h-9 mb-4">
                <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500 text-sm">Blog Image</span>
                </div>
              </div>
              <div className="mb-4">
                <span className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded ${blog.category === 'AI CRM'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-green-100 text-green-800'
                  }`}>
                  {blog.category}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                {blog.title}
              </h3>
              <p className="text-gray-600 mb-4 line-clamp-3">
                {blog.excerpt}
              </p>
              <div className="flex justify-between items-center">
                <Link
                  href={blog.href}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  Read More
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <span className="text-sm text-gray-500">
                  {blog.slug}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Results Count */}
        <div className="text-center mt-12 text-gray-600">
          Showing {filteredBlogs.length} of {allBlogs.length} blogs
        </div>
      </div>
    </div>
  )
}
