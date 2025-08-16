import Link from 'next/link'

export default function AICRM3Page() {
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
                <span className="text-gray-500 ml-1 md:ml-2">AI CRM</span>
              </div>
            </li>
          </ol>
        </nav>

        <div className="mb-8">
          <div className="mb-4">
            <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">AI CRM</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Automation in Customer Service: The Future is Now</h1>
          <p className="text-lg text-gray-600">Explore how automation is reshaping customer service and improving response times.</p>
        </div>

        <article className="prose prose-lg max-w-none">
          <div className="mb-8">
            <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center mb-6">
              <span className="text-gray-500">Blog Featured Image</span>
            </div>
          </div>

          <p className="text-lg text-gray-700 mb-6">
            Customer service automation is no longer a futuristic concept—it's here and transforming how businesses interact with their customers. 
            From chatbots to automated workflows, AI-powered automation is revolutionizing customer service delivery.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">The Rise of Intelligent Chatbots</h2>
          
          <p className="text-gray-700 mb-4">
            Modern chatbots powered by natural language processing can handle complex customer inquiries, 
            provide instant responses, and escalate issues to human agents when necessary.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 my-8">
            <p className="text-blue-800">
              <strong>Automation Benefit:</strong> 24/7 customer support availability with instant response times, 
              significantly improving customer satisfaction and reducing support costs.
            </p>
          </div>
        </article>

        <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-200">
          <Link href="/AiCrm/AICRM2" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous: Smart Analytics
          </Link>
          <Link href="/AiCrm/AICRM4" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
            Next: Personalization at Scale
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}
