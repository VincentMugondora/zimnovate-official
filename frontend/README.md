# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Contact Us | Grantee Convening 2026 Digital Agency</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Literata:wght@400;600;700&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind Configuration -->
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "surface-container-low": "#f3f4f5",
                    "primary-container": "#005ae0",
                    "on-surface": "#191c1d",
                    "outline-variant": "#c3c6d7",
                    "on-error": "#ffffff",
                    "outline": "#737686",
                    "secondary": "#785900",
                    "on-tertiary-container": "#e4e1e1",
                    "on-surface-variant": "#424654",
                    "surface": "#f8f9fa",
                    "surface-tint": "#0055d4",
                    "primary-fixed": "#dae2ff",
                    "secondary-container": "#fdc003",
                    "deep-navy": "#002B5B",
                    "on-primary-container": "#d9e0ff",
                    "secondary-fixed": "#ffdf9e",
                    "on-tertiary-fixed": "#1c1b1b",
                    "tertiary-container": "#656464",
                    "primary": "#0044ae",
                    "inverse-surface": "#2e3132",
                    "tertiary": "#4d4c4c",
                    "surface-border": "#E5E7EB",
                    "error-container": "#ffdad6",
                    "on-secondary": "#ffffff",
                    "on-error-container": "#93000a",
                    "surface-variant": "#e1e3e4",
                    "surface-dim": "#d9dadb",
                    "background": "#f8f9fa",
                    "tertiary-fixed-dim": "#c8c6c5",
                    "on-primary": "#ffffff",
                    "inverse-on-surface": "#f0f1f2",
                    "inverse-primary": "#b2c5ff",
                    "on-secondary-fixed": "#261a00",
                    "primary-fixed-dim": "#b2c5ff",
                    "muted-gray": "#6B7280",
                    "on-tertiary-fixed-variant": "#474746",
                    "surface-container-highest": "#e1e3e4",
                    "on-primary-fixed-variant": "#003fa3",
                    "tertiary-fixed": "#e5e2e1",
                    "surface-container-lowest": "#ffffff",
                    "on-primary-fixed": "#001848",
                    "surface-bright": "#f8f9fa",
                    "surface-container-high": "#e7e8e9",
                    "secondary-fixed-dim": "#fabd00",
                    "error": "#ba1a1a",
                    "surface-container": "#edeeef",
                    "on-secondary-fixed-variant": "#5b4300",
                    "on-secondary-container": "#6c5000",
                    "on-background": "#191c1d",
                    "on-tertiary": "#ffffff"
            },
            "borderRadius": {
                    "DEFAULT": "0.125rem",
                    "lg": "0.25rem",
                    "xl": "0.5rem",
                    "full": "0.75rem"
            },
            "spacing": {
                    "margin-desktop": "40px",
                    "gutter": "24px",
                    "container-max": "1280px",
                    "base": "8px",
                    "margin-mobile": "16px"
            },
            "fontFamily": {
                    "label-md": ["Plus Jakarta Sans"],
                    "body-md": ["Plus Jakarta Sans"],
                    "body-lg": ["Plus Jakarta Sans"],
                    "headline-md": ["Literata"],
                    "headline-lg-mobile": ["Literata"],
                    "headline-lg": ["Literata"],
                    "headline-xl": ["Literata"],
                    "body-sm": ["Plus Jakarta Sans"]
            },
            "fontSize": {
                    "label-md": ["14px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600"}],
                    "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                    "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                    "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "600"}],
                    "headline-lg-mobile": ["28px", {"lineHeight": "36px", "fontWeight": "700"}],
                    "headline-lg": ["32px", {"lineHeight": "40px", "fontWeight": "700"}],
                    "headline-xl": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                    "body-sm": ["14px", {"lineHeight": "20px", "fontWeight": "400"}]
            }
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .faq-accordion[open] .faq-icon {
            transform: rotate(180deg);
        }
        .hero-pattern {
            background-color: #f8f9fa;
            background-image: radial-gradient(#002B5B10 1px, transparent 1px);
            background-size: 24px 24px;
        }
    </style>
</head>
<body class="bg-background text-on-surface font-body-md selection:bg-secondary-container selection:text-on-secondary-container">
<!-- TopNavBar -->
<header class="w-full top-0 sticky z-50 bg-surface border-b border-surface-border transition-all duration-300" id="main-nav">
<div class="flex justify-between items-center h-20 max-w-container-max mx-auto px-margin-desktop">
<div class="font-headline-md text-headline-md font-bold text-deep-navy">Grantee Convening 2026</div>
<nav class="hidden md:flex items-center space-x-8">
<a class="text-on-surface-variant hover:text-primary font-body-md text-body-md transition-colors duration-200" href="#">Services</a>
<a class="text-on-surface-variant hover:text-primary font-body-md text-body-md transition-colors duration-200" href="#">Portfolio</a>
<a class="text-on-surface-variant hover:text-primary font-body-md text-body-md transition-colors duration-200" href="#">Process</a>
<a class="text-on-surface-variant hover:text-primary font-body-md text-body-md transition-colors duration-200" href="#">About</a>
<a class="text-on-surface-variant hover:text-primary font-body-md text-body-md transition-colors duration-200" href="#">Insights</a>
</nav>
<div class="flex items-center gap-4">
<button class="bg-primary text-on-primary px-6 py-3 rounded-lg font-label-md text-label-md hover:shadow-lg hover:translate-y-[-2px] transition-all active:opacity-80">
                    Let's Talk
                </button>
</div>
</div>
</header>
<main>
<!-- Hero Section -->
<section class="hero-pattern py-24 md:py-32 px-margin-mobile md:px-margin-desktop text-center">
<div class="max-w-4xl mx-auto">
<h1 class="font-headline-xl text-headline-xl md:text-headline-xl text-deep-navy mb-6 tracking-tight">
                    Let's Build Something <span class="bg-secondary-container px-2 rounded-sm">Great Together</span>
</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                    Partner with our specialists to architect high-performance digital solutions tailored to your business objectives.
                </p>
</div>
</section>
<!-- Contact Section -->
<section class="py-20 px-margin-mobile md:px-margin-desktop bg-surface-container-lowest">
<div class="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
<!-- Contact Form -->
<div class="lg:col-span-7 bg-surface p-8 md:p-12 rounded-xl border border-surface-border shadow-sm">
<h2 class="font-headline-lg text-headline-lg text-deep-navy mb-8">Send us a Message</h2>
<form class="space-y-6">
<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
<div class="space-y-2">
<label class="font-label-md text-label-md text-on-surface-variant">Full Name</label>
<input class="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-body-md" placeholder="John Doe" type="text"/>
</div>
<div class="space-y-2">
<label class="font-label-md text-label-md text-on-surface-variant">Email Address</label>
<input class="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-body-md" placeholder="john@example.com" type="email"/>
</div>
</div>
<div class="space-y-2">
<label class="font-label-md text-label-md text-on-surface-variant">Subject</label>
<input class="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-body-md" placeholder="Project Inquiry" type="text"/>
</div>
<div class="space-y-2">
<label class="font-label-md text-label-md text-on-surface-variant">Message</label>
<textarea class="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-body-md" placeholder="Tell us about your goals..." rows="5"></textarea>
</div>
<button class="bg-primary text-on-primary w-full md:w-auto px-10 py-4 rounded-lg font-label-md text-label-md hover:shadow-xl transition-all hover:bg-primary-container" type="submit">
                            Send Inquiry
                        </button>
</form>
</div>
<!-- Office Info -->
<div class="lg:col-span-5 space-y-8">
<div class="bg-deep-navy text-on-primary-container p-8 md:p-12 rounded-xl h-full flex flex-col justify-between">
<div>
<h2 class="font-headline-lg text-headline-lg mb-8 text-surface-container-lowest">Office Information</h2>
<div class="space-y-8">
<div class="flex items-start gap-4">
<span class="material-symbols-outlined text-secondary-container" data-icon="location_on">location_on</span>
<div>
<p class="font-label-md text-label-md text-secondary-fixed mb-1">Visit Us</p>
<p class="font-body-md text-body-md opacity-90">12th Floor, Celestial Towers<br/>Samora Machel Ave, Harare<br/>Zimbabwe</p>
</div>
</div>
<div class="flex items-start gap-4">
<span class="material-symbols-outlined text-secondary-container" data-icon="call">call</span>
<div>
<p class="font-label-md text-label-md text-secondary-fixed mb-1">Call Us</p>
<p class="font-body-md text-body-md opacity-90">+263 77 560 2738</p>
</div>
</div>
<div class="flex items-start gap-4">
<span class="material-symbols-outlined text-secondary-container" data-icon="mail">mail</span>
<div>
<p class="font-label-md text-label-md text-secondary-fixed mb-1">Email Us</p>
<p class="font-body-md text-body-md opacity-90">hello@grantee-convening-2026.com</p>
</div>
</div>
</div>
</div>
<div class="mt-12 rounded-lg overflow-hidden h-48 relative grayscale contrast-125 border border-outline/20">
<img class="w-full h-full object-cover opacity-60" data-alt="A clean, minimalist map rendering of a metropolitan area in Harare, Zimbabwe. The visual style is high-contrast architectural black and white, featuring geometric road patterns and elegant typography. The mood is corporate and precise, reflecting a professional business district atmosphere with soft ambient light." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKaqV7hDsZVmwHX15jlipvooCc0h-CxZ5GbnDGTzK92bXPqcwZ0CtzAUmf0AuDI3TTwnpKpJlcmcd6bv3Bp5ysODgB1J5PSh13vgvg6bh1kNupbCGtspGeFpTWm6EH7fBr762qd2ak0KzacqefE4f_cTlYvX1vUbwGHWh9B8eve98nLT_j8_KltrWs_8CeHRvUNCF3WziKlMKOpXjFQGyUQTV1oWok1L4IbrV6fzUOkGdH4XOVAfuwNYhA7yylzlwetFxgVyCjUxg"/>
<div class="absolute inset-0 bg-deep-navy/40 flex items-center justify-center">
<span class="bg-secondary-container text-on-secondary-container px-4 py-2 rounded-full font-label-md text-label-md shadow-lg">HQ Location</span>
</div>
</div>
</div>
</div>
</div>
</section>
<!-- FAQ Section -->
<section class="py-20 px-margin-mobile md:px-margin-desktop bg-surface">
<div class="max-w-3xl mx-auto">
<div class="text-center mb-12">
<h2 class="font-headline-lg text-headline-lg text-deep-navy mb-4">Frequently Asked Questions</h2>
<p class="font-body-md text-body-md text-on-surface-variant">Common queries about working with Grantee Convening 2026.</p>
</div>
<div class="space-y-4">
<details class="faq-accordion group bg-surface-container-lowest border border-surface-border rounded-xl">
<summary class="flex justify-between items-center p-6 cursor-pointer list-none">
<span class="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors">What is your typical project timeline?</span>
<span class="material-symbols-outlined faq-icon transition-transform duration-300" data-icon="expand_more">expand_more</span>
</summary>
<div class="px-6 pb-6 text-on-surface-variant font-body-md">
                            Most enterprise projects span 8-12 weeks, depending on complexity. We follow an agile methodology with bi-weekly sprints to ensure consistent progress and transparency.
                        </div>
</details>
<details class="faq-accordion group bg-surface-container-lowest border border-surface-border rounded-xl">
<summary class="flex justify-between items-center p-6 cursor-pointer list-none">
<span class="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors">Do you offer post-launch support?</span>
<span class="material-symbols-outlined faq-icon transition-transform duration-300" data-icon="expand_more">expand_more</span>
</summary>
<div class="px-6 pb-6 text-on-surface-variant font-body-md">
                            Yes, we provide tiered maintenance packages including security updates, performance monitoring, and iterative feature development to ensure your solution scales effectively.
                        </div>
</details>
<details class="faq-accordion group bg-surface-container-lowest border border-surface-border rounded-xl">
<summary class="flex justify-between items-center p-6 cursor-pointer list-none">
<span class="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors">How do you handle project communication?</span>
<span class="material-symbols-outlined faq-icon transition-transform duration-300" data-icon="expand_more">expand_more</span>
</summary>
<div class="px-6 pb-6 text-on-surface-variant font-body-md">
                            We utilize Slack for daily communication and Jira for task management. You'll have a dedicated Project Manager and access to a real-time dashboard tracking all milestones.
                        </div>
</details>
</div>
</div>
</section>
<!-- Final CTA Section -->
<section class="py-24 px-margin-mobile md:px-margin-desktop bg-surface-container-lowest overflow-hidden relative">
<div class="absolute -right-20 -top-20 w-64 h-64 bg-secondary-container/10 rounded-full blur-3xl"></div>
<div class="max-w-container-max mx-auto text-center relative z-10">
<h2 class="font-headline-lg text-headline-lg text-deep-navy mb-8">Ready to transform your digital presence?</h2>
<div class="flex flex-col md:flex-row items-center justify-center gap-4">
<button class="bg-secondary-container text-on-secondary-container px-10 py-5 rounded-xl font-label-md text-label-md font-bold shadow-md hover:shadow-xl hover:translate-y-[-4px] transition-all">
                        Book a Discovery Call
                    </button>
<button class="bg-surface border border-outline-variant text-on-surface-variant px-10 py-5 rounded-xl font-label-md text-label-md hover:bg-surface-variant transition-all">
                        View Portfolio
                    </button>
</div>
</div>
</section>
</main>
<!-- Footer -->
<footer class="w-full pt-20 pb-10 bg-deep-navy">
<div class="max-w-container-max mx-auto px-margin-desktop flex flex-col md:flex-row justify-between items-start gap-12">
<div class="space-y-6">
<div class="font-headline-md text-headline-md text-surface-container-lowest">Grantee Convening 2026</div>
<p class="text-on-tertiary-container max-w-sm opacity-70">
                    Leading the digital transformation in Africa through innovative software architecture and data-driven strategies.
                </p>
</div>
<div class="grid grid-cols-2 md:grid-cols-3 gap-12">
<div class="space-y-4">
<h4 class="text-secondary-fixed font-label-md text-label-md uppercase tracking-wider">Agency</h4>
<ul class="space-y-2">
<li><a class="text-on-tertiary-container hover:text-secondary-container transition-colors" href="#">About</a></li>
<li><a class="text-on-tertiary-container hover:text-secondary-container transition-colors" href="#">Careers</a></li>
<li><a class="text-on-tertiary-container hover:text-secondary-container transition-colors" href="#">Insights</a></li>
</ul>
</div>
<div class="space-y-4">
<h4 class="text-secondary-fixed font-label-md text-label-md uppercase tracking-wider">Legal</h4>
<ul class="space-y-2">
<li><a class="text-on-tertiary-container hover:text-secondary-container transition-colors" href="#">Privacy Policy</a></li>
<li><a class="text-on-tertiary-container hover:text-secondary-container transition-colors" href="#">Terms of Service</a></li>
</ul>
</div>
<div class="space-y-4">
<h4 class="text-secondary-fixed font-label-md text-label-md uppercase tracking-wider">Social</h4>
<ul class="space-y-2">
<li><a class="text-on-tertiary-container hover:text-secondary-container transition-colors" href="#">LinkedIn</a></li>
<li><a class="text-on-tertiary-container hover:text-secondary-container transition-colors" href="#">Twitter</a></li>
<li><a class="text-on-tertiary-container hover:text-secondary-container transition-colors" href="#">Instagram</a></li>
</ul>
</div>
</div>
</div>
<div class="max-w-container-max mx-auto px-margin-desktop mt-20 pt-8 border-t border-white/10">
<p class="text-on-tertiary-container font-body-sm text-body-sm opacity-50">© 2024 Grantee Convening 2026 Digital Agency. All rights reserved.</p>
</div>
</footer>
<script>
        // Micro-interactions and effects
        window.addEventListener('scroll', () => {
            const nav = document.getElementById('main-nav');
            if (window.scrollY > 50) {
                nav.classList.add('shadow-sm', 'h-16');
                nav.classList.remove('h-20');
            } else {
                nav.classList.remove('shadow-sm', 'h-16');
                nav.classList.add('h-20');
            }
        });

        // Simple form validation visual feedback
        const form = document.querySelector('form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const btn = form.querySelector('button');
                const originalText = btn.innerText;
                btn.innerText = 'Message Sent!';
                btn.classList.replace('bg-primary', 'bg-green-600');
                form.reset();
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.classList.replace('bg-green-600', 'bg-primary');
                }, 3000);
            });
        }
    </script>
</body></html>
```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
