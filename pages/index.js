export default function HomePage({ services, posts }) {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="bg-[url(/img/hero-banner.jpg)] bg-bottom h-screen bg-no-repeat bg-cover text-white px-6 text-center flex flex-col items-center justify-center">
        {/* <p className="text-md italic font-title max-w-2xl mx-auto">
          The divine glow of Shiva
        </p> */}
        <h1 className="text-2xl md:text-5xl font-bold mt-4 mb-4 font-title">Welcome to Shivaura</h1>
        <p className="text-md md:text-lg max-w-2xl mx-auto font-body">
          Represents calm beauty, inner balance, and radiant skin.
        </p>

        <a
          href="/contact"
          className="mt-8 inline-block px-6 py-2 rounded-full text-[var(--background)] text-md font-title font-medium bg-[var(--heading)] hover:bg-[var(--accent-primary)] transition"
        >
          Discover More →
        </a>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-15 md:py-25 px-6 max-w-5xl mx-auto">
        <h2 className="text-lg font-bold font-title mb-5 text-[var(--heading)] text-center">About Us</h2>
        <p className="text-xl md:text-3xl font-semibold font-body text-center max-w-3xl mx-auto text-[var(--text-primary)]">
          Shivaura offers a luxurious blend of skincare, spa, and wellness experiences designed to rejuvenate your mind and body, bringing harmony, radiance, and relaxation through refined, holistic treatments.
        </p>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-[var(--background)]">
        <div className="bg-[var(--heading)] rounded-2xl py-15 md:py-20 px-5 md:px-10 max-w-6xl mx-2 md:mx-auto">
          <h2 className="text-lg font-bold font-title mb-3 text-[var(--background)] text-center">Our Services</h2>
          <p className="text-xl md:text-3xl font-semibold font-body mb-10 text-center max-w-3xl mx-auto text-[var(--background)]">Discover our signature treatments designed to renew your skin, body, and soul.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {services.slice(0, 3).map((service) => (
              <a
                href={`/services/${service.slug}`}
                key={service.id}
                className="bg-[var(--background)] hover:bg-[var(--accent-primary)] p-4 rounded-xl shadow hover:shadow-xl transition block"
              >
                {service._embedded["wp:featuredmedia"] && (
                  <img
                    src={service._embedded["wp:featuredmedia"][0].source_url}
                    alt={service.title.rendered}
                    className="rounded mb-5 h-48 w-full object-cover"
                  />
                )}

                <h3 className="text-xl font-semibold font-title mb-3">
                  {service.title.rendered}
                </h3>

                <div
                  className="text-[var(--text-primary)] font-body text-md"
                  dangerouslySetInnerHTML={{
                    __html: service.excerpt.rendered,
                  }}
                />
              </a>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="/services"
              className=" inline-block px-6 py-2 rounded-full text-md font-title font-medium bg-[var(--background)] hover:bg-[var(--accent-primary)] transition text-[var(--heading)]"
            >
              View More →
            </a>
          </div>
        </div>
      </section>

      {/* LATEST POSTS */}
      <section className="py-15 md:py-25 px-5 md:px-10 max-w-6xl mx-auto">
        <h2 className="text-lg font-bold font-title mb-5 text-[var(--heading)] text-center">Latest Posts</h2>
        <p className="text-xl md:text-3xl font-semibold font-body mb-10 text-center max-w-3xl mx-auto text-[var(--text-primary)]">Stay inspired with the latest updates in skincare and holistic wellness.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts.slice(0, 3).map((post) => (
            <a
              href={`/blog/${post.slug}`}
              key={post.id}
              className="p-4 rounded-xl shadow bg-[#fff] hover:shadow-xl transition"
            >
              {/* Featured Image */}
              {post._embedded["wp:featuredmedia"] && (
                <img
                  src={post._embedded["wp:featuredmedia"][0].source_url}
                  alt={post.title.rendered}
                  className="rounded mb-5 h-48 w-full object-cover"
                />
              )}

              <h3 className="text-xl font-semibold mb-3 font-title">
                {post.title.rendered}
              </h3>

              <div
                className="font-body"
                dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
              ></div>
            </a>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="/blog"
            className="inline-block px-6 py-2 rounded-full text-md text-[var(--background)] font-title font-medium bg-[var(--heading)] hover:bg-[var(--accent-primary)] transition"
          >
            View All Posts →
          </a>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="mx-2 md:mx-auto bg-[url(/img/contact-banner.jpg)] bg-center h-80 bg-no-repeat bg-cover rounded-2xl py-10 px-5 md:px-10 max-w-6xl flex flex-col items-center justify-center">
        <h2 className="text-lg font-bold font-title mb-5 text-[var(--background)] text-center">Ready to elevate your wellness journey?</h2>
        <p className="text-xl md:text-3xl font-semibold font-body mb-5 text-center max-w-3xl mx-auto text-[var(--background)]">We’d love to guide you toward a more radiant, balanced you.</p>

        <a
          href="/contact"
          className="text-[#fff] inline-block px-6 py-2 rounded-full text-md font-title font-medium bg-[var(--accent-primary)] hover:bg-[var(--heading)] transition"
        >
          Contact Us →
        </a>
      </section>
    </div>
  );
}

export async function getStaticProps() {
  const base = "http://localhost/shivAura/wp-json/wp/v2";

  const [servicesRes, postsRes] = await Promise.all([
    fetch(`${base}/service?_embed&per_page=6`),
    fetch(`${base}/posts?_embed&per_page=3`),
  ]);

  const services = await servicesRes.json();
  const posts = await postsRes.json();

  return {
    props: { services, posts },
    revalidate: 60,
  };
}
