Drop your real Android screenshots in this folder with these exact filenames:

- hero.png      -> Main hero phone (e.g. Login screen or Chats inbox)
- screen-1.png  -> Sign in & Create account screen
- screen-2.png  -> Chats inbox screen
- screen-3.png  -> Connect & Invite code screen
- screen-4.png  -> Encrypted chat room screen
- screen-5.png  -> Settings & themes screen

Portrait mobile PNGs (9:19.5 or 9:20 ratio) look best.
Then in index.html, copy each image's `data-shot-src` value to `src` and remove
the `is-missing` class so it loads cleanly with zero 404 console errors.

