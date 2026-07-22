# Eco-Blithe website

Next.js 14 (App Router) with Tailwind and MongoDB Atlas, built for Vercel.

## What is built

- Full design system (tailwind.config.ts, globals.css): colors, fonts, focus states, reduced motion support.
- Layout shell: Navbar, Footer, floating WhatsAppButton on all pages.
- Home page: hero, real period poverty stats, the Sponsor-a-Pad widget, products teaser.
- Sponsor-a-Pad widget (components/SponsorWidget.tsx): the signature feature. Snap button counters for personal and sponsored packs, a live impact readout, and a one tap pre-filled WhatsApp order link.
- Products page: all four offerings from the info form, each with a WhatsApp enquiry link.
- Services page: workshops, hygiene campaigns, corporate partnerships, each with a WhatsApp quote request link.
- About page: mission, vision, values, and the problem statement, taken directly from the info form.
- Gallery page: grid of outreach photos with captions. See public/images/HOW_TO_ADD_PHOTOS.txt for exactly which photo goes where.
- Team page: Gugulethu Zwane (CEO), Owami (Finance), and Nompumelelo Motaung (Marketing).
- Testimonials page and API: visitors can read approved testimonials and submit new ones. New submissions are saved as unapproved.
- Contact page and form: phone, email, hours, address, a WhatsApp button, and a contact form that saves messages to the database.
- FAQs page: the confirmed questions and answers from the info form and from the client, as an accordion.
- Blog list and single post pages, backed by MongoDB.
- Internal post authoring page at /blog/new, protected by the admin password. New posts save as unpublished drafts.
- Admin dashboard at /admin, protected by the admin password. Approve or unapprove testimonials, publish or unpublish blog posts, and delete either one, all from the website itself, with no need to open MongoDB Atlas directly.

## Before you run it

1. Real photos. See public/images/HOW_TO_ADD_PHOTOS.txt for the exact file names needed and which photo goes in each one. Also add team-owami.jpg (a duplicate of team-ceo.jpg for now, until a separate cropped photo of Owami exists).
2. Brand colors and logo. Current colors were estimated from the flyer and logo images. Update tailwind.config.ts and globals.css if the client provides exact brand colors.
3. Choose your own ADMIN_PASSWORD, share it only with whoever should be able to approve testimonials and manage blog posts.

## Local setup

Run these commands from inside the project folder, the one that contains this README and package.json.

```
npm install
copy .env.local.example .env.local
npm run dev
```

Then open http://localhost:3000 in your browser.

## MongoDB Atlas setup

1. Create a free account at mongodb.com/cloud/atlas/register.
2. Create a free M0 cluster.
3. Create a database user with a username and password. Save the password somewhere safe.
4. Under Network Access, add both your current IP address and 0.0.0.0/0, so that Vercel can also reach the database once deployed.
5. Click Connect, choose Drivers, choose Node.js, and copy the connection string shown.
6. Paste that string into .env.local as the value of MONGODB_URI, replacing the password placeholder with your real password, and adding eco-blithe as the database name right before the question mark.

If you see an error containing "querySrv ECONNREFUSED" when running the site, some networks and computers block the short mongodb+srv:// connection string format. Go back to Atlas's Connect screen, choose Drivers, and select an older driver version (4.1 or earlier) to get a longer mongodb:// style connection string instead, which avoids that problem. Use that longer string in MONGODB_URI instead, keeping the same username, password, and eco-blithe database name.

## Admin area

Set ADMIN_PASSWORD in .env.local to any password of your choosing. Then visit /admin/login, log in with that password, and you will reach the admin dashboard. From there, testimonials can be approved, unapproved, or deleted, and blog posts (written at /blog/new) can be published, unpublished, or deleted. This same password protects /blog/new directly as well.

## Deploying on Vercel

1. Push this project to a GitHub repository.
2. Go to vercel.com, sign in with GitHub, and import that repository.
3. Before deploying, open Environment Variables and add both MONGODB_URI and ADMIN_PASSWORD, with the same values as in your .env.local file.
4. Click Deploy.

## Why this stack

Next.js on Vercel was chosen instead of a separate Express server because Vercel is built around Next.js API routes running as serverless functions. A standalone Express backend would fight against that instead of using it. MongoDB Atlas is used for testimonials, blog posts, and contact form messages. Every other page is static content, which is faster to build and has nothing that can break live on Demo Day.
