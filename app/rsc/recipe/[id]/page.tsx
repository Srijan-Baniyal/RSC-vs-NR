// NO 'use client' = This runs on the SERVER

import { formatDate } from "date-fns";
import { marked } from "marked";
import _ from "lodash";
import { SaveButton } from "./SaveButton";
import { CommentForm } from "./CommentForm";
import { recipes, comments as commentsData } from "@/app/lib/data";

// Server Component - async function!
export default async function RSCRecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Get data directly from our data source (simulating database access)
  // In production, this would be actual database queries
  const recipe = recipes[id as keyof typeof recipes];
  const comments = commentsData[id as keyof typeof commentsData] || [];

  if (!recipe) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-red-600">Recipe not found</p>
      </div>
    );
  }

  // Process data on the SERVER
  const formattedDate = formatDate(new Date(recipe.createdAt), "MMMM dd, yyyy");
  const htmlInstructions = marked(recipe.instructions);
  const sortedComments = _.sortBy(comments, "createdAt").reverse();

  // Renders to HTML on server - browser gets the final result!
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Approach indicator */}
        <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded">
          <div className="flex items-center">
            <span className="text-2xl mr-3">🟢</span>
            <div>
              <h3 className="font-bold text-green-800">
                React Server Components
              </h3>
              <p className="text-sm text-green-600">
                Static content as HTML • Only 5kb JavaScript for interactivity •
                Parallel data fetching
              </p>
            </div>
          </div>
        </div>

        <article className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Recipe image */}
          <div className="relative h-96">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8">
            {/* All this is just HTML - 0kb JavaScript needed! */}
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {recipe.title}
            </h1>
            <p className="text-gray-600 mb-8">
              Posted on <span className="font-semibold">{formattedDate}</span>{" "}
              by <span className="font-semibold">{recipe.author}</span>
            </p>

            {/* Ingredients section */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Ingredients
              </h2>
              <ul className="space-y-2">
                {recipe.ingredients.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Instructions section */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Instructions
              </h2>
              <div
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: htmlInstructions }}
              />
            </section>

            {/* Client Component - only THIS needs JavaScript (~3kb) */}
            <div className="mb-8">
              <SaveButton recipeId={id} />
            </div>

            {/* Static comments - already rendered as HTML */}
            <section className="border-t pt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Comments ({sortedComments.length})
              </h2>
              <div className="space-y-6">
                {sortedComments.map((comment) => (
                  <div key={comment.id} className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-gray-900">
                        {comment.author}
                      </p>
                      <p className="text-yellow-500">
                        {"⭐".repeat(comment.rating)}
                      </p>
                    </div>
                    <p className="text-gray-700 mb-2">{comment.text}</p>
                    <p className="text-sm text-gray-500">
                      {formatDate(new Date(comment.createdAt), "MMMM dd, yyyy")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Client Component - only THIS needs JavaScript (~2kb) */}
            <div className="mt-8 border-t pt-8">
              <CommentForm recipeId={id} />
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
