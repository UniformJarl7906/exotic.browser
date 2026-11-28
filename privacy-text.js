/* PRIVACY POLICY TEXT - edit the text between the backticks.
   Syntax:
     # Title          main title
     ## Heading       section heading
     > text           large intro line
     ~ text           small note (e.g. last updated)
     - text           bullet point
     | a | b |        table row (first row is the header)
     blank line       new paragraph
     **bold**   ==code==   [link text](https://example.com)
   Do not use the backtick character inside the text.
   Remember to change the "Last updated" date when the policy changes.
   TODO (owner): in section 11 replace "the exotic project" with the legal name of the responsible person or organisation. */
window.EXOTIC_PRIVACY = `
# Privacy Policy

> Short version: exotic has no analytics, no ad tracking and does not collect user data. The only thing saved is one small entry in your own browser that remembers your cookie-notice choice. It never leaves your device.

~ Last updated: 28 November 2026

## 1. What exotic collects

exotic has no analytics of its own, no advertising or marketing tracking, no accounts, no forms and no collection of user data on this website. We do not sell or share personal data.

The one thing stored is a local-storage entry in your own browser that remembers that you accepted the cookie notice (section 2). It stays on your device and is never sent to us.

This is separate from the technical processing done by external providers that deliver the site (hosting, fonts, maintenance status). That processing happens at those providers and under their policies. See sections 4 to 7.

## 2. Cookies and local storage

| Method | Used by exotic? | Purpose | Necessary / optional |
| Cookies | No | None | None |
| Local storage | Yes, one entry: ==exotic-notice== | Remembers that you accepted the cookie notice so it is not shown again. Nothing else is stored. | Necessary for the notice to work |
| Session storage, IndexedDB | No | None | None |
| Tracking pixels, fingerprinting | No | None | None |

We set no cookies. The first time you visit, a notice at the bottom of the page tells you this. Clicking Accept saves the ==exotic-notice== entry in your browser's local storage so the notice does not return. You can remove it at any time by clearing this site's data in your browser, and the notice will appear again.

External services you reach through this site may handle data under their own policies (sections 4 to 7). If we ever add optional features such as analytics, they will be off by default, you will be asked for consent, and this policy will be updated first.

## 3. Aether (built-in AI)

**Status.** Aether is planned and not yet available, so no Aether data is processed today. It will be optional and can be disabled in settings.

**AI processing.** When Aether is used, your messages are sent to the AI provider currently in use, either directly or through exotic's own API backend that forwards them. That provider processes the messages under its own privacy terms, which apply in addition to this policy. Providers may change over time, and the current provider will be named here before release. Do not send anything through Aether that you would not want a third-party AI service to process.

**Chat history.** It has not yet been decided whether history will be stored locally or on a server. Before release we will state here where it is stored, how you delete it and how long it is kept, and we will not release Aether before that is documented.

## 4. Hosting: GitHub Pages

This website is hosted on GitHub Pages. GitHub may process IP addresses and technical information (such as browser type and request times) through hosting and server logs. We do not receive or control these logs. See [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## 5. Google Fonts

The website loads fonts from Google Fonts. When you open the site, your browser contacts Google's servers, and Google may receive technical information such as your IP address and browser details. See [Google's privacy policy](https://policies.google.com/privacy).

## 6. Third-party services

| Service | Used for | Data involved |
| GitHub Pages (GitHub) | Website hosting | IP address, technical request data, server logs |
| Google Fonts (Google) | Typefaces | IP address, technical request data |
| Discord | Community, only if you click our Discord links | Handled by Discord under its own policy |
| Proton Mail | Email contact | Your address and message, if you write to us |
| GoFundMe | Optional donations, only if you choose to donate | Only if you click the GoFundMe button: you leave this site and GoFundMe handles your visit under its own policy. Nothing from GoFundMe loads on this site. |
| jsonstorage.com | Checks whether maintenance mode is switched on | IP address and technical request data. The check runs when a page opens and repeats while it stays open. No personal data is sent by us. |
| AI providers | Aether (not yet released) | Messages you send to Aether. Providers will be listed here before release. |

## 7. Email and donations

If you write to us, we receive your email address and message and use them only to answer you.

Donations are optional and made through GoFundMe. When you press Donate and choose GoFundMe, you are taken to our fundraiser page on GoFundMe in a new tab. Nothing from GoFundMe is loaded on this site before you click. Once you open that page, GoFundMe handles your visit, the payment and any information you give under GoFundMe's own privacy policy, not us. We do not process payments or store donor details.

## 8. Retention

- **Website visits:** we store nothing on our side. Logs at GitHub and Google follow their own retention rules.
- **Notice choice:** the local-storage entry stays in your browser until you clear site data.
- **Emails:** kept only as long as needed to handle your request, then deleted. We may keep them longer where the law requires.
- **Aether chat history:** to be specified before release (section 3).

## 9. Your rights (GDPR)

Where the GDPR applies, you have the right to access your personal data, have it corrected or erased, restrict or object to its processing, and receive it in a portable format. Where processing is based on consent, you can withdraw it at any time. In practice, the personal data we hold is limited to emails you send us. To use a right, write to the address below. You also have the right to complain to the Swedish Authority for Privacy Protection ([IMY](https://www.imy.se)) or your local data protection authority.

## 10. Security

The website is a static site with no login, no forms and no database. We keep HTTPS enabled on GitHub Pages and load no third-party scripts. The only third-party requests the site makes are the ones listed in section 6. We do not claim protection beyond that: no online service can guarantee absolute security, and security measures for the browser and Aether will be described when those exist.

## 11. Controller and contact

The controller for personal data described in this policy is the exotic project. Contact: [exotic.browser@protonmail.com](mailto:exotic.browser@protonmail.com).

## 12. Changes

We will update this policy and its date whenever it actually changes, for example when Aether is released.
`;
