"use client";

import { useState, useEffect } from "react";
import { formatDate } from "date-fns";
import { marked } from "marked";
import _ from "lodash";

interface Recipe {
  id: string;
  title: string;
  author: string;
  createdAt: string;
  image: string;
  ingredients: string[];
  instructions: string;
}

interface Comment {
  id: string;
  recipeId: string;
  author: string;
  text: string;
  rating: number;
  createdAt: string;
}

export default function TraditionalRecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [recipeId, setRecipeId] = useState<string>("");

  useEffect(() => {
    params.then((p) => setRecipeId(p.id));
  }, [params]);

  // Fetch data in the browser
  useEffect(() => {
    if (!recipeId) return;

    async function fetchData() {
      try {
        // First request - get recipe
        const recipeRes = await fetch(`/api/recipes/${recipeId}`);
        const recipeData = await recipeRes.json();
        setRecipe(recipeData);

        // Second request - get comments (waterfall!)
        const commentsRes = await fetch(`/api/recipes/${recipeId}/comments`);
        const commentsData = await commentsRes.json();
        setComments(commentsData);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    }

    fetchData();
  }, [recipeId]);

  // Show loading spinner
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Loading delicious recipe...</p>
          <p className="text-sm text-gray-400 mt-2">
            ⚠️ Traditional approach - downloading 107kb JavaScript...
          </p>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-red-600">Recipe not found</p>
      </div>
    );
  }

  // Process data in the BROWSER
  const formattedDate = formatDate(new Date(recipe.createdAt), "MMMM dd, yyyy");
  const htmlInstructions = marked(recipe.instructions);
  const sortedComments = _.sortBy(comments, "createdAt").reverse();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Approach indicator */}
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded">
          <div className="flex items-center">
            <span className="text-2xl mr-3">🔴</span>
            <div>
              <h3 className="font-bold text-red-800">
                Traditional Client-Side Rendering
              </h3>
              <p className="text-sm text-red-600">
                All content rendered with JavaScript • 107kb bundle • Sequential
                data fetching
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
            {/* Static content - but needs JavaScript to render */}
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

            {/* Interactive button - DOES need JavaScript */}
            <div className="mb-8">
              <SaveButton recipeId={recipeId} />
            </div>

            {/* Static comments - but needs JavaScript to render */}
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

            {/* Interactive form - DOES need JavaScript */}
            <div className="mt-8 border-t pt-8">
              <CommentForm recipeId={recipeId} />
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

function SaveButton({ recipeId }: { recipeId: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      onClick={() => {
        setSaved(true);
        console.log("Saved recipe:", recipeId);
      }}
      className={`px-6 py-3 rounded-lg font-semibold transition-all ${
        saved
          ? "bg-green-600 text-white"
          : "bg-blue-600 text-white hover:bg-blue-700"
      }`}
    >
      {saved ? "✓ Saved to Your Recipes" : "💾 Save Recipe"}
    </button>
  );
}

function CommentForm({ recipeId }: { recipeId: string }) {
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Submit comment
    await fetch(`/api/recipes/${recipeId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ recipeId, text, rating }),
    });

    setText("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-xl font-bold text-gray-900">Leave a Comment</h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Your Rating
        </label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className="text-2xl transition-transform hover:scale-110"
            >
              {star <= rating ? "⭐" : "☆"}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Your Comment
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          rows={4}
          placeholder="Share your experience with this recipe..."
          required
        />
      </div>

      <button
        type="submit"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
      >
        Post Comment
      </button>

      {submitted && (
        <p className="text-green-600 font-semibold">
          ✓ Comment posted successfully!
        </p>
      )}
    </form>
  );
}
