// This is the main React component that renders your blog page
export default function BlogPage({ posts }) {
  return (
    <div>


      {/* Page Title */}
      <section className="bg-[url(/img/inner-banner.jpg)] bg-center h-80 bg-no-repeat bg-cover text-white px-6 text-center flex flex-col items-center justify-center">
        <h1 className="text-2xl md:text-5xl font-bold mt-4 mb-4 font-title">Blogs</h1>
      </section>

      {/* Grid container for posts */}
      <div className="my-3 md:my-10 grid grid-cols-1 md:grid-cols-3 gap-8 py-5 px-3 md:px-6 max-w-6xl mx-auto">
        {/* Loop through all posts */}
        {posts.map((post) => {
          // Get the featured image if it exists
          const featuredImage =
            post._embedded?.['wp:featuredmedia']?.[0]?.source_url;

          return (
            <a
              href={`/blog/${post.slug}`} // Link to single blog page
              key={post.id} // Unique key required by React
              className="p-4 rounded-xl shadow bg-[#fff] hover:shadow-xl transition"
            >
              {/* Featured Image */}
              {featuredImage && (
                <img
                  src={featuredImage}
                  alt={post.title.rendered}
                  className="w-full h-48 object-cover mb-3 rounded"
                />
              )}

              {/* Post Title */}
              <h2 className="text-lg font-semibold mb-3 font-title">
                {post.title.rendered}
              </h2>

              {/* Post Excerpt */}
              <div
                className="font-body text-sm"
                dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
              ></div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

/* -----------------------------------------
   This function runs **before the page is built**
   in Next.js (at build time or ISR time)
------------------------------------------ */
export async function getStaticProps() {
  // Fetch posts from WordPress REST API with embedded featured images
  const res = await fetch(
    "http://localhost/shivAura/wp-json/wp/v2/posts?_embed"
  );
  const posts = await res.json(); // Convert API response to JavaScript object

  return {
    props: { posts }, // Pass posts as props to BlogPage component
    revalidate: 60, // ISR: Rebuild this page every 60 seconds
  };
}
