export default function Footer() {
  return (
    <footer className="py-6 ">
      <div className="bg-[var(--heading)] rounded-2xl py-10 px-5 md:px-10 max-w-6xl mx-2 md:mx-auto">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          <div>
            {/* Replace with your logo */}
            <div className="w-40 mb-5">
              <img src="/img/logo-lite.png" />
            </div>

            {/* Description */}
            <p className="max-w-md mb-5 text-[var(--background)] text-sm font-body font-light">
              We delivers premium skincare, spa, and wellness services crafted to refresh, restore, and elevate your inner and outer glow through personalized, high-quality treatments.
            </p>

            {/* SUPPORT DETAILS */}
            <div className="flex flex-wrap items-center gap-5">

              {/* Email */}
              <div className="flex flex-col items-start gap-1">
                  <p className="font-semibold text-md font-title text-[var(--background)]">E-mail Us</p>
                  <a href="mailto:info@shivaura.com" className="text-[var(--background)] font-light text-sm font-body font-light">info@shivaura.com</a>
              </div>

              {/* Phone */}
              <div className="flex flex-col items-start gap-1">
                  <p className="font-semibold text-md font-title text-[var(--background)]">Phone</p>
                  <a href="tel:9876543210" className="text-[var(--background)] font-light text-sm font-body font-light">+91 9876543210</a>
              </div>

              {/* Address */}
              <div className="flex flex-col items-start gap-1">
                  <p className="font-semibold text-md font-title text-[var(--background)]">Address</p>
                  <p className="text-[var(--background)] font-light text-sm font-body font-light">ShivAura Clinic, Surat, Gujarat - 378098</p>
              </div>
            </div>

          </div>

          <div>
            {/* Links */}
            <div className="flex flex-col items-start md:items-center justify-between text-center gap-2">
              <h3 className="font-semibold mb-2 text-lg font-title text-[var(--background)]">Quick Links</h3>
              <a href="/" className="text-[var(--background)] font-light hover:text-[var(--accent-primary)] font-body">Home</a>
              <a href="/services" className="text-[var(--background)] font-light hover:text-[var(--accent-primary)] font-body">Services</a>
              <a href="/blog" className="text-[var(--background)] font-light hover:text-[var(--accent-primary)] font-body">Blog</a>
              <a href="/contact" className="text-[var(--background)] font-light hover:text-[var(--accent-primary)] font-body">Contact</a>
            </div>
          </div>

          <div>
            {/* Opening Hours */}
            <div className="flex flex-col items-start md:items-center justify-between text-center gap-2">
              <h3 className="font-semibold mb-2 text-lg font-title text-[var(--background)]">Opening Hours</h3>
              <p className="text-[var(--background)] font-light font-body">Mon–Fri: 9:00 AM – 9:00 PM</p>
              <p className="text-[var(--background)] font-light font-body">Saturday: 10:00 AM – 6:00 PM</p>
              <p className="text-[var(--background)] font-light font-body">Sunday: Closed</p>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-10 border-t border-[#505050]"></div>

        {/* BOTTOM LINKS */}
        <div className="text-center">

          {/* Copyright */}
          <p className="text-[var(--background)] font-light font-body text-sm">Copyright © {new Date().getFullYear()} All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
