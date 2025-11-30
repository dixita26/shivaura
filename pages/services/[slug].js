export default function SingleService({ service }) {
  return (
    <div>
      {/* <a href="/services" className="text-blue-600 mb-5 inline-block">
        ← Back to Services
      </a> */}

      {/* Page Title */}
      <section className="bg-[url(/img/inner-banner.jpg)] bg-center h-80 bg-no-repeat bg-cover text-white px-6 text-center flex flex-col items-center justify-center">
        <h1 className="max-w-5xl text-2xl md:text-5xl font-bold mt-4 mb-4 font-title">{service.title.rendered}</h1>
      </section>

      <div className="max-w-5xl mx-2 md:mx-auto py-10 md:py-20">  
        {/* Featured Image */}
        {service._embedded["wp:featuredmedia"] && (
          <img
            src={service._embedded["wp:featuredmedia"][0].source_url}
            alt={service.title.rendered}
            className="rounded mb-8 h-64 md:h-96 w-full object-cover rounded-2xl"
          />
        )}

        {/* ACF Description Field */}
        {service.acf?.description && (
          <div className="text-lg mb-6 font-body">
            {service.acf.description}
          </div>
        )}

        {/* Full content (if exists) */}
        <div
          className="prose prose-lg font-body"
          dangerouslySetInnerHTML={{
            __html: service.content.rendered,
          }}
        ></div>

        {/* Doctor Section */}
        {service.acf?.doctors_image && (
          <section className="bg-[#fff] py-5 md:py-10 mt-16 pr-0 md:pr-8 rounded-3xl mx-2 md:mx-auto max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-6 md:px-1">

              {/* Left: Doctor Image */}
              <div className="flex justify-center">
                <img
                  src={service.acf.doctors_image.url}
                  alt={service.acf.doctors_name}
                  className="rounded-2xl w-full max-w-sm object-cover"
                />
              </div>

              {/* Right: Doctor Details */}
              <div>
                <p className="text-md font-title text-[var(--text-primary)] font-medium mb-2">Meet Our Specialist</p>
                <h2 className="text-xl md:text-4xl font-title text-[var(--heading)] font-bold mb-4">
                  {service.acf.doctors_name}
                </h2>

                {/* Info Paragraph */}
                {service.acf.doctors_info && (
                  <p className="text-[var(--text-primary)] font-body text-sm md:text-md leading-relaxed mb-6">
                    {service.acf.doctors_info}
                  </p>
                )}

                {/* Details */}
                <div className="space-y-4 text-lg">
                  <p>
                    <span className="font-semibold text-[var(--text-primary)] text-sm md:text-md font-body">Position :</span>{" "}
                    <span className="font-normal text-[var(--text-primary)] text-sm md:text-md font-body">{service.acf.doctors_position}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-[var(--text-primary)] text-sm md:text-md font-body">Experience :</span>{" "}
                    <span className="font-normal text-[var(--text-primary)] text-sm md:text-md font-body">{service.acf.doctors_experience}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-[var(--text-primary)] text-sm md:text-md font-body">Phone :</span>{" "}
                    <span className="font-normal text-[var(--text-primary)] text-sm md:text-md font-body">{service.acf.doctors_phone}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-[var(--text-primary)] text-sm md:text-md font-body">Email :</span>{" "}
                    <span className="font-normal text-[var(--text-primary)] text-sm md:text-md font-body">{service.acf.doctors_email}</span>
                  </p>
                </div>

              </div>
            </div>
          </section>
        )}

      </div>
    </div>
  );
}

export async function getStaticPaths() {
  const res = await fetch(
    "http://localhost/shivAura/wp-json/wp/v2/service"
  );
  const services = await res.json();

  const paths = services.map((service) => ({
    params: { slug: service.slug },
  }));

  return { paths, fallback: "blocking" };
}

export async function getStaticProps({ params }) {
  const res = await fetch(
    `http://localhost/shivAura/wp-json/wp/v2/service?slug=${params.slug}&_embed`
  );

  const service = await res.json();

  return {
    props: { service: service[0] },
    revalidate: 60,
  };
}
