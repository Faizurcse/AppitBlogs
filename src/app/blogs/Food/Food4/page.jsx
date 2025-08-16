import Link from 'next/link'

export default function Food4Page() {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link href="/" className="text-gray-700 hover:text-blue-600">Home</Link>
            </li>
            <li>
              <div className="flex items-center">
                <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                <Link href="/blogs" className="text-gray-700 hover:text-blue-600 ml-1 md:ml-2">Blogs</Link>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-500 ml-1 md:ml-2">Food</span>
              </div>
            </li>
          </ol>
        </nav>

        <div className="mb-8">
          <div className="mb-4">
            <span className="inline-block bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">Food</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">International Flavors: Spices and Herbs from Around the World</h1>
          <p className="text-lg text-gray-600">Explore the diverse world of spices and herbs that bring international dishes to life.</p>
        </div>

        <article className="prose prose-lg max-w-none">
          <div className="mb-8">
            <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center mb-6">
              <span className="text-gray-500">Blog Featured Image</span>
            </div>
          </div>

          <p className="text-lg text-gray-700 mb-6">
            Spices and herbs are the soul of international cuisine, transforming simple ingredients into extraordinary dishes. 
            Each region of the world has its signature flavors that tell the story of its culinary heritage.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">The Spice Routes of History</h2>
          
          <p className="text-gray-700 mb-4">
            The trade of spices shaped world history, driving exploration and cultural exchange. 
            Today, these same spices continue to connect us across borders and time.
          </p>

          <div className="bg-green-50 border-l-4 border-green-400 p-4 my-8">
            <p className="text-green-800">
              <strong>Flavor Journey:</strong> Exploring international spices and herbs opens up a world of culinary possibilities, 
              allowing you to travel the globe through your taste buds.
            </p>
          </div>
        </article>

        <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-200">
          <Link href="/Food/Food3" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous: Seasonal Ingredients
          </Link>
          <Link href="/Food/Food5" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
            Next: Modern Plating
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}
