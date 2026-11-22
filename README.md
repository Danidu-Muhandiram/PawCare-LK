# PET SHOP

**A pet-care and pet-supplies shopping application for pet owners.**

PET SHOP brings pet products and care services together in one easy-to-explore storefront. Visitors can browse products for different kinds of pets, read product details, use a shopping cart, and learn about available care services.

## Preview

![Animated preview of the PET SHOP website](https://raw.githubusercontent.com/Danidu-Muhandiram/Food-Website/main/public/preview/petshop.gif)

> **Please note:** This project is under development. The website is not yet a complete online store, and some displayed product information is for preview purposes.

## Contents

- [What you can do](#what-you-can-do)
- [Products and services](#products-and-services)
- [Development status](#development-status)
- [Run the project](#run-the-project)
- [Project layout](#project-layout)

## What you can do

- **Explore the shop:** Browse a sample collection of pet food and supplies.
- **View product details:** Open a product page for more information.
- **Use the shopping cart:** Add products, change quantities, or remove items. Your cart is saved in your browser.
- **Discover care services:** Read about care options and prepare an inquiry.
- **Get in touch:** Visit the contact page or use an inquiry form to open a message in your email app.
- **Learn about PET SHOP:** Visit the About page to learn more about the business.

## Products and services

The sample product collection includes food for:

- Cats and dogs
- Birds
- Rabbits
- Fish

The Services section covers:

- Veterinary care
- Grooming
- Pet pharmacy
- Diet and nutrition
- Daycare and boarding

## Development status

The storefront, product browsing, product detail pages, and browser-based cart are in place. The project is still under development, so it is not ready to handle real online orders or confirmed service bookings.

Checkout, customer accounts, live product availability, and booking workflows are not currently available. Product prices and ratings are sample values; contact the business to confirm current prices and availability.

## Run the project

### Requirements

- [Node.js](https://nodejs.org/) 20.6 or newer, and npm
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (the free tier is enough)

### Start the development server

1. Clone the repository and open its folder:

   ```bash
   git clone https://github.com/Danidu-Muhandiram/Food-Website.git
   cd Food-Website
   ```

2. Install the project packages:

   ```bash
   npm install
   ```

3. Create your local env file from the example and fill in the values (see [Environment variables](#environment-variables)):

   ```bash
   cp .env.example .env.local
   ```

4. In MongoDB Atlas, go to **Security > Network Access** and add your current IP address. Otherwise the app can't reach the database.

5. Load the starting product list into the database:

   ```bash
   npm run seed
   ```

6. Start the local development server:

   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000) in your browser. To check the database connection, open [http://localhost:3000/api/health](http://localhost:3000/api/health). It should show `"status":"ok"`.

### Environment variables

Real values go in `.env.local`, which Git ignores. `.env.example` lists the same names with placeholders only, so never put real values in it.

| Variable | Required | What it's for |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB Atlas connection string (Atlas > Connect > Drivers). Include the database name, e.g. `.../petshop?retryWrites=true&w=majority`. If your password has characters like `@ : / ? # %`, URL-encode them. |
| `CLOUDINARY_CLOUD_NAME` | No | Only used by scripts that list or upload images. The site itself loads images from public Cloudinary URLs. |
| `CLOUDINARY_API_KEY` | No | Same as above. |
| `CLOUDINARY_API_SECRET` | No | Same as above. Keep it secret. |

The app checks the required variables when it starts. If one is missing or in the wrong format, it stops with a message saying which one. On a hosting provider such as Vercel, add the same variables in the project settings.

### Available commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local development server. |
| `npm run build` | Creates a production build. Needs `MONGODB_URI`, since product pages are built from the database. |
| `npm run start` | Runs the production build locally. |
| `npm run lint` | Checks the code for lint errors. |
| `npm run typecheck` | Checks the TypeScript types without building. |
| `npm run seed` | Adds or updates products in MongoDB from `scripts/data/products.ts`. Safe to run more than once. |

## Project layout

| Path | Purpose |
| --- | --- |
| `src/app/` | Website pages, including the shop, cart, services, About, and Contact pages. |
| `src/app/api/` | API routes, e.g. `/api/health`. |
| `src/components/` | Shared page sections and reusable interface components. |
| `src/lib/` | Shared and browser-safe code: product types, cart, and utility logic. |
| `src/lib/cloudinary-loader.ts` | Serves product and pet images from Cloudinary (`petcare.lk` folder) with automatic format, quality, and resizing. |
| `src/server/` | Backend-only code: database connection, env checks, API error handling, Mongoose models, and queries. These files can't be imported into browser code. |
| `scripts/` | Command-line scripts, such as the product seed script and its data. |
