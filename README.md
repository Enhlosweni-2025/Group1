# Eco-Blithe Website

A website built for Eco-Blithe, a women-led social enterprise based at
the University of the Free State, Bloemfontein, South Africa.
Eco-Blithe provides affordable reusable sanitary pads and menstrual
health education to help reduce period poverty among girls and women.

This project was built as part of the StartupX Pilot Buildathon 2026,
a program run by BridgeWork connecting student developers with real
small businesses.

## About the Project

Many girls in South Africa miss school regularly because they cannot
afford disposable sanitary pads. Eco-Blithe addresses this by selling
affordable reusable pad packs, running menstrual health workshops and
hygiene campaigns at schools, and partnering with organisations that
want to sponsor products for girls in need.

This website gives Eco-Blithe an online presence, explains their
mission and products clearly, and includes a Sponsor-a-Pad feature
that lets visitors buy a pack for themselves, sponsor one for a girl
who cannot afford it, or both, before sending the order through
WhatsApp, which is how Eco-Blithe already takes orders.

## Built With

- [Next.js](https://nextjs.org/) - React framework used to build the pages
- [Tailwind CSS](https://tailwindcss.com/) - styling
- [MongoDB Atlas](https://www.mongodb.com/atlas) - stores testimonials, blog posts, and contact messages
- [Vercel](https://vercel.com/) - hosting

## Features

- Home, About, Products, Services, Gallery, Team, Testimonials, FAQs, Blog, and Contact pages
- Sponsor-a-Pad widget: choose a quantity for yourself and a quantity to sponsor, see the total update live, and send the order through a pre-filled WhatsApp message
- A contact form that saves messages, with basic spam protection
- A public testimonial submission form
- A blog with individual post pages
- A password-protected admin dashboard for approving testimonials and publishing blog posts, so the business does not need a developer for day-to-day content updates
- Mobile-friendly design throughout

## Project Structure

- `src/app` - every page on the site, one folder per page
- `src/app/api` - behind-the-scenes routes that read from and write to the database
- `src/components` - reusable pieces used across multiple pages, such as the navigation bar and footer
- `src/lib` - shared helper functions
- `src/middleware.ts` - protects the admin dashboard and the blog authoring page behind a password
- `public/images` - all photos and the logo used on the site

## License

Built for Eco-Blithe as part of the StartupX Pilot Buildathon 2026.
