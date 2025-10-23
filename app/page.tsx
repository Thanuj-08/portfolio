import Script from 'next/script'


export const metadata = {
title: 'Thanuj Ram S — Software Engineer',
description: 'Thanuj Ram S — software engineer. Portfolio, projects, and contact.',
alternates: { canonical: 'https://yourdomain.com' }
}


export default function Home() {
const jsonLd = {
"@context": "https://schema.org",
"@type": "Person",
name: 'Thanuj Ram S',
url: 'https://yourdomain.com',
sameAs: [
'https://www.linkedin.com/in/thanujram',
'https://github.com/thanujram',
'https://twitter.com/thanujram'
],
jobTitle: 'Software Engineer',
image: 'https://yourdomain.com/profile.jpg'
}


return (
<main className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
<Script id="person-schema" type="application/ld+json">
{JSON.stringify(jsonLd)}
</Script>


<img src="/profile.jpg" alt="Thanuj Ram S" className="w-40 h-40 rounded-full mb-6" />
<h1 className="text-4xl font-bold">Thanuj Ram S</h1>
<p className="text-lg mt-4 max-w-xl">Software engineer • Open source • [City]</p>


<p className="mt-6">
<a href="https://linkedin.com/in/thanujram" target="_blank">LinkedIn</a> ·
<a href="https://github.com/thanujram" target="_blank">GitHub</a> ·
<a href="mailto:you@example.com">Contact</a>
</p>
</main>
)
}