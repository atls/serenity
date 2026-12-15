# Serenity accessibility statement

[Report an accessibility barrier](https://github.com/atls/serenity/issues/new?template=bug.yaml)

If you cannot reach **Войти** (Sign in) from the home page with a keyboard,
[open the sign-in form directly](https://accounts.serenity.demo.atls.tech/signin).

## What we checked

On 15 December 2026, we checked the public demo while signed out, using a
keyboard in a desktop browser at 1280 × 720.

- On the [home page](https://serenity.demo.atls.tech/), focus started in
  the search field. We used Shift+Tab to reach **Заказы** (Orders) and
  **Специалисты** (Specialists) and Enter to open each listing.
- On the sign-in page, Tab moved through the login and password fields,
  the recovery and registration links, and the sign-in button. We did not
  submit the form.

## Known limitations

- In the home page header, Tab moves from **Заказы** directly to the search
  field, skipping **Войти**. Shift+Tab skips it in the other direction too.
- The home page search box has a visible prompt, but the browser's
  accessibility tree did not expose a name for the control.

These checks did not cover screen readers, mobile devices or signed-in
workflows. They do not establish WCAG conformance.

## How to report a barrier

[Open a Bug issue](https://github.com/atls/serenity/issues/new?template=bug.yaml)
and tell us:

1. Which page and control you were using
2. What you tried, including the keys or gestures you used
3. What happened, what you expected and whether you could continue
4. Your browser and operating system, and any assistive technology you used

A text description is enough. You do not need to disclose a disability or
attach a recording. Issues are public, so leave out personal information,
passwords and sign-in links containing tokens.
