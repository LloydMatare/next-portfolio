This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.


## Contact email configuration

The contact form delivers enquiries to `lloydsmatare@gmail.com` using Resend.
Configure `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in `.env.local` for local development and in your hosting provider's environment settings for deployment. Never commit your API key.

`RESEND_FROM_EMAIL` must be a sender on a domain verified in your Resend account (for example, `Portfolio Contact <portfolio@evolveictsummit.com>`). Do not use the Gmail inbox as the sender: Gmail is the recipient, and the visitor's validated email is set as Reply-To.

The `onboarding@resend.dev` test sender can only send to your Resend account email. The form sends one notification to the portfolio owner, rather than an automatic email to arbitrary visitors. Success means Resend accepted the message; final delivery can be checked in the Resend dashboard.

`MONGODB_URI` is optional for contact delivery. When configured, messages are also saved for the admin inbox; a database outage does not mark an accepted email as failed.

## Next.js resources

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
