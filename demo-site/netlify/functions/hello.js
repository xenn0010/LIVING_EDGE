// Simple Netlify Edge Function for demo
export default async (request, context) => {
  // Simulate some processing time (50-150ms)
  const delay = Math.floor(Math.random() * 100) + 50;
  await new Promise(resolve => setTimeout(resolve, delay));

  return new Response(
    JSON.stringify({
      message: "Hello from Living Edge Demo!",
      timestamp: new Date().toISOString(),
      region: context.geo?.country || "unknown",
      processingTime: `${delay}ms`
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=0, must-revalidate"
      }
    }
  );
};

export const config = {
  path: "/hello"
};
