import Link from "next/link";

export default function BundleAnalysisPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 mb-4 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            📊 Bundle Size Evidence
          </h1>
          <p className="text-xl text-gray-600">
            Real production build analysis from Next.js
          </p>
        </div>

        {/* Build Output */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Production Build Output
          </h2>
          <p className="text-gray-600 mb-4">
            This is the actual output from{" "}
            <code className="bg-gray-100 px-2 py-1 rounded">pnpm build</code>:
          </p>

          <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm overflow-x-auto">
            <pre>{`Route (app)                         Size  First Load JS    
┌ ○ /                             3.4 kB         118 kB
├ ○ /_not-found                      0 B         115 kB
├ ƒ /api/recipes/[id]                0 B            0 B
├ ƒ /api/recipes/[id]/comments       0 B            0 B
├ ƒ /rsc/recipe/[id]             1.06 kB         116 kB
└ ƒ /traditional/recipe/[id]     44.1 kB         159 kB
+ First Load JS shared by all     121 kB
  ├ chunks/3d4b052efa45d882.js     14 kB
  ├ chunks/55b94017425e8bbe.js   17.2 kB
  ├ chunks/db6551f78526d813.js   59.2 kB
  └ other shared chunks (total)  30.5 kB`}</pre>
          </div>
        </div>

        {/* Analysis */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* RSC Analysis */}
          <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <span className="text-3xl mr-3">🟢</span>
              <h3 className="text-2xl font-bold text-green-900">RSC Page</h3>
            </div>

            <div className="space-y-3">
              <div>
                <div className="text-sm text-green-700 font-semibold">
                  Route Size:
                </div>
                <div className="text-3xl font-bold text-green-900">1.06 kB</div>
                <div className="text-xs text-green-600">
                  Only the page-specific code
                </div>
              </div>

              <div>
                <div className="text-sm text-green-700 font-semibold">
                  First Load JS:
                </div>
                <div className="text-3xl font-bold text-green-900">116 kB</div>
                <div className="text-xs text-green-600">
                  Including React runtime + shared chunks
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-green-300">
                <div className="text-sm font-semibold text-green-800 mb-2">
                  What&apos;s in the 1.06 kB:
                </div>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>✅ SaveButton component (~500 bytes)</li>
                  <li>✅ CommentForm component (~560 bytes)</li>
                  <li>❌ No date-fns (runs on server)</li>
                  <li>❌ No marked (runs on server)</li>
                  <li>❌ No lodash (runs on server)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Traditional Analysis */}
          <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <span className="text-3xl mr-3">🔴</span>
              <h3 className="text-2xl font-bold text-red-900">
                Traditional Page
              </h3>
            </div>

            <div className="space-y-3">
              <div>
                <div className="text-sm text-red-700 font-semibold">
                  Route Size:
                </div>
                <div className="text-3xl font-bold text-red-900">44.1 kB</div>
                <div className="text-xs text-red-600">
                  All dependencies bundled
                </div>
              </div>

              <div>
                <div className="text-sm text-red-700 font-semibold">
                  First Load JS:
                </div>
                <div className="text-3xl font-bold text-red-900">159 kB</div>
                <div className="text-xs text-red-600">
                  Including React runtime + shared chunks
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-red-300">
                <div className="text-sm font-semibold text-red-800 mb-2">
                  What&apos;s in the 44.1 kB:
                </div>
                <ul className="text-sm text-red-700 space-y-1">
                  <li>✅ Page component code</li>
                  <li>✅ SaveButton component</li>
                  <li>✅ CommentForm component</li>
                  <li>❌ date-fns library (~20 kB)</li>
                  <li>❌ marked library (~15 kB)</li>
                  <li>❌ lodash functions (~5 kB)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Direct Comparison
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Metric
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-green-700">
                    RSC
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-red-700">
                    Traditional
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-blue-700">
                    Difference
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-gray-50">
                  <td className="py-4 px-4 font-semibold">Page-Specific JS</td>
                  <td className="text-center py-4 px-4 text-green-600 font-bold text-xl">
                    1.06 kB
                  </td>
                  <td className="text-center py-4 px-4 text-red-600 font-bold text-xl">
                    44.1 kB
                  </td>
                  <td className="text-center py-4 px-4 text-blue-600 font-bold">
                    41.6x smaller
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-4 font-semibold">
                    Total First Load JS
                  </td>
                  <td className="text-center py-4 px-4 text-green-600 font-bold text-xl">
                    116 kB
                  </td>
                  <td className="text-center py-4 px-4 text-red-600 font-bold text-xl">
                    159 kB
                  </td>
                  <td className="text-center py-4 px-4 text-blue-600 font-bold">
                    37% smaller
                  </td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="py-4 px-4">Includes date-fns</td>
                  <td className="text-center py-4 px-4 text-green-600 font-bold">
                    No (Server)
                  </td>
                  <td className="text-center py-4 px-4 text-red-600 font-bold">
                    Yes (Client)
                  </td>
                  <td className="text-center py-4 px-4 text-gray-600">
                    ~20 kB saved
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-4 px-4">Includes marked</td>
                  <td className="text-center py-4 px-4 text-green-600 font-bold">
                    No (Server)
                  </td>
                  <td className="text-center py-4 px-4 text-red-600 font-bold">
                    Yes (Client)
                  </td>
                  <td className="text-center py-4 px-4 text-gray-600">
                    ~15 kB saved
                  </td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="py-4 px-4">Includes lodash</td>
                  <td className="text-center py-4 px-4 text-green-600 font-bold">
                    No (Server)
                  </td>
                  <td className="text-center py-4 px-4 text-red-600 font-bold">
                    Yes (Client)
                  </td>
                  <td className="text-center py-4 px-4 text-gray-600">
                    ~5 kB saved
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Key Insights */}
        <div className="bg-gradient-to-r text-black rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">🎯 Key Insights</h2>

          <div className="space-y-4">
            <div className="bg-amber-200 rounded-lg p-4">
              <div className="font-bold mb-2">
                1. Page-Specific Code: 41.6x Smaller
              </div>
              <div className="text-sm">
                RSC sends only 1.06 kB vs Traditional&apos;s 44.1 kB.
                That&apos;s a massive difference for the actual page logic!
              </div>
            </div>

            <div className="bg-amber-200 rounded-lg p-4">
              <div className="font-bold mb-2">2. Libraries Run on Server</div>
              <div className="text-sm">
                date-fns, marked, and lodash never reach the browser in RSC.
                They execute on the server and only send HTML.
              </div>
            </div>

            <div className="bg-amber-200 rounded-lg p-4">
              <div className="font-bold mb-2">3. Same Shared Runtime</div>
              <div className="text-sm">
                Both approaches share the same Next.js/React runtime (~115 kB).
                The difference is in page-specific code.
              </div>
            </div>

            <div className="bg-amber-200 rounded-lg p-4">
              <div className="font-bold mb-2">4. Real Performance Impact</div>
              <div className="text-sm">
                On slow connections, downloading 43 kB less JavaScript means
                pages load seconds faster and become interactive immediately.
              </div>
            </div>
          </div>
        </div>

        {/* How to Verify */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            🔍 How to Verify Yourself
          </h2>

          <div className="space-y-4 text-gray-700">
            <div>
              <div className="font-semibold text-gray-900 mb-2">
                1. Build the project:
              </div>
              <code className="block bg-gray-900 text-green-400 p-3 rounded">
                pnpm build
              </code>
            </div>

            <div>
              <div className="font-semibold text-gray-900 mb-2">
                2. Check the output in terminal
              </div>
              <p className="text-sm">
                You&apos;ll see the exact same numbers shown above.
              </p>
            </div>

            <div>
              <div className="font-semibold text-gray-900 mb-2">
                3. Use Browser DevTools:
              </div>
              <ul className="list-disc list-inside text-sm space-y-1 ml-4">
                <li>Open DevTools Network tab</li>
                <li>Visit /rsc/recipe/1 → Check JS size</li>
                <li>Visit /traditional/recipe/1 → Check JS size</li>
                <li>Compare the difference!</li>
              </ul>
            </div>

            <div>
              <div className="font-semibold text-gray-900 mb-2">
                4. Analyze bundles in detail:
              </div>
              <code className="block bg-gray-900 text-green-400 p-3 rounded">
                pnpm build:analyze
              </code>
              <p className="text-sm mt-2">
                This will open an interactive bundle analyzer in your browser.
              </p>
            </div>
          </div>
        </div>

        {/* Test Links */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <Link
            href="/traditional/recipe/1"
            className="block bg-red-500 text-white p-6 rounded-lg text-center font-bold hover:bg-red-600 transition-colors"
          >
            Test Traditional (159 kB)
          </Link>
          <Link
            href="/rsc/recipe/1"
            className="block bg-green-500 text-white p-6 rounded-lg text-center font-bold hover:bg-green-600 transition-colors"
          >
            Test RSC (116 kB)
          </Link>
        </div>
      </div>
    </div>
  );
}
