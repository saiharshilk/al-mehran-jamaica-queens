[Live concept](https://saiharshilk.github.io/al-mehran-jamaica-queens/) · [Repository](https://github.com/saiharshilk/al-mehran-jamaica-queens)

# Al Mehran Restaurant
Independent preview. MIT covers code only. The business name, information and any owner photos belong to AL MEHRAN RESTAURANT and are excluded.

## Development
Use Node 20.19+ and npm install followed by npm run dev. Run npm run build and npm run preview for production testing at /al-mehran-jamaica-queens/. Push main for automatic Pages deployment. Check Actions → Pages before sharing.

## Owner updates
Edit src/content/business.ts. Supply seven Sunday-first hours records with full English weekday name and 24-hour HH:mm opens and closes. Equal times indicate closed. Use numeric dollar amounts in the fifth dish slot and strings for cateringDetails. Save approved original photos as optimized WebP in public/photos and map dish names to photos/filename.webp. Confirm certification and ordering before setting halalCertConfirmedCurrent and orderLinkConfirmed. Set openedYear with yearsInBusinessConfirmed. Only add meaning or translations after nameMeaningConfirmed or urduConfirmed, extending i18n.ts and setting dir accordingly. Add confirmed transit and social links to Visit. After explicit approval set isApprovedByOwner true and rebuild to remove noindex and the concept disclosure.

For a custom domain verify it in GitHub, configure Pages settings, add public/CNAME containing the hostname and point the www DNS CNAME to saiharshilk.github.io. Update b.url and Vite base to the new root and enable HTTPS.

## Questions to ask the owner
- What are your full weekly hours?
- Can you share the in-store menu and prices? Clear printed prices on the site can prevent billing mix-ups.
- What catering packages, tray sizes, minimums and lead time apply?
- Can you share your current HMS certificate or listing link?
- Is Uber Eats your preferred ordering link or do you have a direct one?
- What year did you open? May we say “Serving Queens since ____”?
- Does “Mehran” have a meaning you’d like shared?
- Would you like an Urdu version?
- Which subway or bus directions and social profiles should we list?
- May we use your photos? Please send originals.
- Would you like the site added as the Website on your Google Business Profile?

## Lighthouse
Live mobile audit on a371d29 scored 92 Performance, 100 Accessibility, 100 Best Practices and 66 SEO. The only failed SEO audit was crawlability because the public concept deliberately uses noindex. An isolated local production build with isApprovedByOwner enabled scored 100 SEO. The public approval flag remains false.
