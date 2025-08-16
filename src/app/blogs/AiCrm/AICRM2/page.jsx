import Link from 'next/link'

export default function AICRM2Page() {
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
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
                <span className="text-gray-500 ml-1 md:ml-2">AI CRM</span>
              </div>
            </li>
          </ol>
        </nav>

        {/* Blog Header */}
        <div className="mb-8">
          <div className="mb-4">
            <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">AI CRM</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Smart Analytics: Data-Driven Customer Insights</h1>
          <p className="text-lg text-gray-600">Learn how AI-powered analytics provide deep insights into customer behavior and preferences.</p>
        </div>

        {/* Blog Content */}
        <article className="prose prose-lg max-w-none">
          <div className="mb-8">
            <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center mb-6">
              <span className="text-gray-500">Blog Featured Image</span>
            </div>
          </div>

          <p className="text-lg text-gray-700 mb-6">
            In today's data-driven business landscape, understanding customer behavior is no longer optional—it's essential for survival. 
            Smart analytics powered by artificial intelligence is revolutionizing how businesses interpret customer data, 
            turning raw information into actionable insights that drive growth and customer satisfaction.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">The Power of Predictive Analytics</h2>
          
          <p className="text-gray-700 mb-4">
            Traditional analytics focused on what happened in the past. Smart analytics, however, goes beyond historical data 
            to predict what will happen next. By analyzing patterns in customer behavior, purchase history, and interaction data, 
            AI algorithms can forecast future customer needs and identify potential opportunities.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Real-Time Customer Intelligence</h2>

          <p className="text-gray-700 mb-4">
            Modern AI-powered analytics systems provide real-time insights, allowing businesses to respond immediately to 
            changing customer preferences and market conditions. This real-time capability enables proactive customer service 
            and dynamic pricing strategies that adapt to customer behavior patterns.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 my-8">
            <p className="text-blue-800">
              <strong>Key Insight:</strong> Smart analytics transforms customer data from a static record into a dynamic, 
              living intelligence that continuously learns and adapts to provide better business outcomes.
            </p>
          </div>
        </article>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-200">
          <Link href="/AiCrm/AICRM1" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous: AI CRM Revolution
          </Link>
          <Link href="/AiCrm/AICRM3" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
            Next: Automation in Customer Service
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}
