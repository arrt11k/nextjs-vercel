# nextjs-vercel

Vienkārša Next.js lapa, publicēta Vercel platformā.

**Lapa:** https://nextjs-vercel-pearl-theta.vercel.app

## Tehnoloģijas

- [Next.js](https://nextjs.org) (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com)
- [Vercel](https://vercel.com) hostings

## Palaišana lokāli

Vienkāršākais veids: Windows datorā divreiz noklikšķini uz **`weblaunch.bat`**. Tas pārbauda Node.js, pirmajā reizē instalē atkarības, palaiž lapu un atver to pārlūkā.

Vai ar komandām:

```bash
npm install
npm run dev
```

Pēc tam atver http://localhost:3000.

## Publicēšana

Repozitorijs ir savienots ar Vercel: katrs `git push` uz `main` zaru automātiski atjaunina lapu.
