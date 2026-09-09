Save the two composed plates here under their own filenames — no renaming — then
run `npm run bg` from the project root. That points `app/globals.css` at the
real filenames, choosing landscape vs portrait from the name first
(desktop/wide/landscape vs mobile/tall/portrait/phone) and from the images' own
aspect ratio otherwise.

The portrait plate is separately composed; it is never a crop of the landscape
one. Until both files exist, `.hero-bg` falls back to a colour-matched
sky-to-ground gradient.
