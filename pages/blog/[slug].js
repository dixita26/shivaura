export default function SinglePost({ post, relatedPosts }) {
  return (
    <div>

      {/* <a href="/blog" className="text-blue-600 mb-5 inline-block">← Back to Blog</a> */}

      {/* Page Title */}
      <section className="bg-[url(/img/inner-banner.jpg)] bg-center h-80 bg-no-repeat bg-cover text-white px-6 text-center flex flex-col items-center justify-center">
        <h1 className="max-w-5xl text-2xl md:text-5xl font-bold mt-4 mb-4 font-title">{post.title.rendered}</h1>
      </section>

      <div className="max-w-5xl mx-2 md:mx-auto py-10 md:py-20">
        {/* Featured Image */}
        {post._embedded["wp:featuredmedia"] && (
          <img
            src={post._embedded["wp:featuredmedia"][0].source_url}
            alt={post.title.rendered}
            className="rounded mb-8 h-64 md:h-96 w-full object-cover rounded-2xl"
          />
        )}

        <div
          className="prose prose-lg font-body"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        ></div>
      </div>


      {/* RELATED POSTS */}
      <div className="max-w-5xl mx-auto pb-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 font-title text-center">
          Related Posts
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedPosts.map((post) => {
            const featuredImage =
              post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

            return (
              <a
                href={`/blog/${post.slug}`}
                key={post.id}
                className="p-4 rounded-xl shadow bg-white hover:shadow-xl transition block"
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
                <h3 className="text-lg font-semibold mb-3 font-title">
                  {post.title.rendered}
                </h3>

                {/* Excerpt */}
                <div
                  className="font-body text-sm text-gray-600"
                  dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                />
              </a>
            );
          })}
        </div>
      </div>

    </div>
  );
}

export async function getStaticPaths() {
  const res = await fetch("http://localhost/shivAura/wp-json/wp/v2/posts");
  const posts = await res.json();

  const paths = posts.map((post) => ({
    params: { slug: post.slug },
  }));

  return { paths, fallback: "blocking" };
}

export async function getStaticProps({ params }) {
  const base = "http://localhost/shivAura/wp-json/wp/v2/posts";

  // Fetch current single post
  const res = await fetch(`${base}?slug=${params.slug}&_embed`);
  const post = await res.json();

  const postId = post[0].id; // current post ID

  // Fetch 3 related posts (exclude current one)
  const relatedRes = await fetch(
    `${base}?_embed&per_page=3&exclude=${postId}`
  );
  const relatedPosts = await relatedRes.json();

  return {
    props: { post: post[0], relatedPosts },
    revalidate: 60,
  };
}

