# Confidence Concierge VIPP

A responsive, multi-page static website for a private concierge, residence-management and property-support business in Los Cabos.

## Included files

- `index.html` — Homepage, services, experiences, contact form and concierge chat
- `about.html` — Company story, team profiles, values and property-support scope
- `styles.css` — Complete responsive luxury design
- `script.js` — Mobile navigation, animations, contact form and chat behavior
- `favicon.svg` — Browser icon

## Important setup before publishing

Open `script.js` and edit the contact configuration at the top:

```js
const SITE_CONFIG = {
  email: "hello@yourdomain.com",
  whatsappNumber: "",
  brandName: "Confidence Concierge VIPP"
};
```

For WhatsApp, enter the complete number exactly as registered with WhatsApp, including the country code and using digits only:

```js
whatsappNumber: "5216241234567"
```

When no WhatsApp number is configured, the request form and chat use email instead.

## Publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload all website files to the root of the repository.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/root`, then save.
6. GitHub will provide a public URL after deployment.

## Connect a Namecheap domain

After GitHub Pages gives you the site address:

1. In the GitHub repository, open **Settings → Pages**.
2. Enter your domain under **Custom domain**.
3. In Namecheap, open **Domain List → Manage → Advanced DNS**.
4. Add the DNS records recommended by GitHub Pages for your exact domain.
5. Return to GitHub and enable **Enforce HTTPS** after the DNS records finish updating.

DNS records can change, so follow the current GitHub Pages custom-domain instructions shown inside your repository settings.

## Recommended improvements before launch

- Replace the temporary business email and add your WhatsApp number.
- Replace stock photos with original Los Cabos, residence, yacht and team photography.
- Add real client testimonials only after receiving permission.
- Add a privacy notice before collecting personal information through a third-party form service.
- Connect the form to Formspree, EmailJS or a secure backend if you want submissions stored and delivered automatically.
- Add Google Analytics or another privacy-conscious analytics tool only after configuring consent requirements.

## Brand direction

The current name is displayed as:

**Confidence Concierge VIPP**  
*Very Important Personal & Property service*

Alternative future names that fit the same design:

- Confidence Private Office
- Cabo Confidence Concierge
- Confidence Private Services
- The Confidence Collective
- Confidence Estates & Experiences

## Property-service positioning

The website intentionally uses **Property & Sales Support** instead of claiming full brokerage services. This lets the business begin with:

- Client pre-contact
- Appointment coordination
- Showing preparation
- Property readiness verification
- Vendor and owner communication
- Introductions to qualified real estate professionals

Legal advice, appraisals, escrow, closing and regulated representation should remain with qualified specialists.
