import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            React Server Components Explained
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Why RSC isn&apos;t just hype - shown with a recipe blog
          </p>
          <p className="text-lg text-gray-500">
            The same page, built two different ways
          </p>
          <div className="mt-4">
            <Link
              href="/bundle-analysis"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              📊 See Bundle Size Evidence
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-red-600 mb-2">
              107kb → 5kb
            </div>
            <div className="text-gray-600">JavaScript Bundle Size</div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              6x Faster
            </div>
            <div className="text-gray-600">Time to Interactive</div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">0kb</div>
            <div className="text-gray-600">For Static Content</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-xl overflow-hidden border-4 border-red-200">
            <div className="bg-red-500 text-white p-6">
              <div className="flex items-center mb-2">
                <span className="text-3xl mr-3">🔴</span>
                <h2 className="text-2xl font-bold">Traditional Client-Side</h2>
              </div>
              <p className="text-red-100">
                How we&apos;ve been doing it for years
              </p>
            </div>

            <div className="p-6">
              <div className="space-y-4 mb-6">
                <div className="flex items-start">
                  <span className="text-red-500 mr-2 mt-1">❌</span>
                  <div>
                    <div className="font-semibold text-gray-900">
                      107kb JavaScript
                    </div>
                    <div className="text-sm text-gray-600">
                      React + date-fns + marked + lodash
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-red-500 mr-2 mt-1">❌</span>
                  <div>
                    <div className="font-semibold text-gray-900">
                      Sequential Loading
                    </div>
                    <div className="text-sm text-gray-600">
                      Recipe first, then comments (waterfall)
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-sm font-semibold text-gray-700 mb-2">
                  Available Recipes:
                </div>
                <div className="space-y-2">
                  <Link
                    href="/traditional/recipe/1"
                    className="block w-full bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors text-center"
                  >
                    View Chocolate Chip Cookies
                  </Link>
                  <Link
                    href="/traditional/recipe/2"
                    className="block w-full bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors text-center"
                  >
                    View Pizza Margherita
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-xl overflow-hidden border-4 border-green-200">
            <div className="bg-green-500 text-white p-6">
              <div className="flex items-center mb-2">
                <span className="text-3xl mr-3">🟢</span>
                <h2 className="text-2xl font-bold">React Server Components</h2>
              </div>
              <p className="text-green-100">The modern, optimized way</p>
            </div>

            <div className="p-6">
              <div className="space-y-4 mb-6">
                <div className="flex items-start">
                  <span className="text-green-500 mr-2 mt-1">✅</span>
                  <div>
                    <div className="font-semibold text-gray-900">
                      Only 5kb JavaScript
                    </div>
                    <div className="text-sm text-gray-600">
                      Just for Save button & comment form
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-green-500 mr-2 mt-1">✅</span>
                  <div>
                    <div className="font-semibold text-gray-900">
                      Parallel Loading
                    </div>
                    <div className="text-sm text-gray-600">
                      Recipe & comments fetched together
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-sm font-semibold text-gray-700 mb-2">
                  Available Recipes:
                </div>
                <div className="space-y-2">
                  <Link
                    href="/rsc/recipe/1"
                    className="block w-full bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors text-center"
                  >
                    View Chocolate Chip Cookies
                  </Link>
                  <Link
                    href="/rsc/recipe/2"
                    className="block w-full bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors text-center"
                  >
                    View Pizza Margherita
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-600">
          <p className="mb-2">
            Built with <strong>Next.js 15.5.6</strong> •{" "}
            <strong>React 19</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
