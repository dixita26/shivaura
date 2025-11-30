export default function ServicesPage({ services }) {
  return (
    <div>
      
      {/* Page Title */}
      <section className="bg-[url(/img/inner-banner.jpg)] bg-center h-80 bg-no-repeat bg-cover text-white px-6 text-center flex flex-col items-center justify-center">
        <h1 className="text-2xl md:text-5xl font-bold mt-4 mb-4 font-title">Our Services</h1>
      </section>

      <div className="my-3 md:my-10 grid grid-cols-1 md:grid-cols-3 gap-8 py-5 px-3 md:px-6 max-w-6xl mx-auto">
        {services.map((service) => (
          <a
            key={service.id}
            href={`/services/${service.slug}`}
            className="p-4 rounded-xl shadow bg-[#fff] hover:shadow-xl transition"
          >
            {/* Featured Image */}
            {service._embedded["wp:featuredmedia"] && (
              <img
                src={service._embedded["wp:featuredmedia"][0].source_url}
                alt={service.title.rendered}
                className="w-full h-48 object-cover mb-3 rounded"
              />
            )}

            <h2 className="text-lg font-semibold mb-3 font-title">
              {service.title.rendered}
            </h2>

            {/* Excerpt */}
            <div
              className="font-body text-sm"
              dangerouslySetInnerHTML={{
                __html: service.excerpt.rendered,
              }}
            />
          </a>
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const res = await fetch(
    "http://localhost/shivAura/wp-json/wp/v2/service?_embed"
  );

  const services = await res.json();

  return {
    props: { services },
    revalidate: 60,
  };
}
