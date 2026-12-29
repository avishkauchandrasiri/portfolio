// Remove loading screen when loaded
window.addEventListener('load', () => {
    const loader = document.getElementById('loading');
    if (loader) {
        loader.classList.add('hidden');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 600);
    }
});

// Custom Cursor (desktop)
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

if (cursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        setTimeout(() => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        }, 100);
    });
}

// Mobile Menu Toggle
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.classList.toggle('show');
    }
}

// Smooth Scroll
function smoothScroll(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        const navLinks = document.getElementById('navLinks');
        if (navLinks) {
            navLinks.classList.remove('show');
        }
    }
}

// Dark Mode Toggle with localStorage Persistence
const darkToggleBtn = document.getElementById('darkToggle');

function applyTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    if (darkToggleBtn) {
        darkToggleBtn.innerHTML = isDark
            ? '<i class="fas fa-sun"></i> Light Mode'
            : '<i class="fas fa-moon"></i> Dark Mode';
    }
}

// Load saved preference on startup
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark') {
    applyTheme(true);
}

function toggleDarkMode() {
    const isDark = !document.body.classList.contains('dark-mode');
    applyTheme(isDark);
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
}

// Typing Effect
const textToType = 'Web Developer | Software Developer | Digital Marketer';
const typingElement = document.getElementById('typing');
let typeIndex = 0;

function typeWriter() {
    if (typingElement && typeIndex < textToType.length) {
        typingElement.textContent += textToType.charAt(typeIndex);
        typeIndex++;
        setTimeout(typeWriter, 80);
    }
}
setTimeout(typeWriter, 700);

// Scroll Reveal & Skill Bar Animation
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    const revealPoint = 120;

    reveals.forEach((element) => {
        const revealTop = element.getBoundingClientRect().top;
        if (revealTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });

    const topBtn = document.getElementById('topBtn');
    if (topBtn) {
        topBtn.style.display = window.scrollY > 450 ? 'block' : 'none';
    }
}

window.addEventListener('scroll', reveal);
reveal();

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Projects Category Filter
function filterProjects(category, btn) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach((b) => b.classList.remove('active'));
    if (btn) {
        btn.classList.add('active');
    }

    const cards = document.querySelectorAll('.project-card[data-category]');
    cards.forEach((card) => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

// FAQ Accordion
function toggleFaq(button) {
    const item = button.closest('.faq-item');
    if (item) {
        item.classList.toggle('open');
    }
}

// Contact Form Submission (FormSubmit AJAX)
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        formStatus.className = 'form-status';
        formStatus.textContent = '';

        try {
            const response = await fetch('https://formsubmit.co/ajax/avishkaumayanga1@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    name: contactForm.name.value,
                    email: contactForm.email.value,
                    service: contactForm.service ? contactForm.service.value : 'General Inquiry',
                    message: contactForm.message.value,
                    _subject: 'New Portfolio Contact Message!',
                }),
            });

            if (response.ok) {
                formStatus.className = 'form-status success';
                formStatus.textContent = 'Thank you! Your message has been sent successfully.';
                contactForm.reset();
            } else {
                throw new Error('Submission failed');
            }
        } catch (err) {
            formStatus.className = 'form-status error';
            formStatus.textContent = 'Could not send via form right now. Please email or WhatsApp directly.';
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    });
}

// Live GitHub Statistics via Official GitHub REST API
const ghReposEl = document.getElementById('ghRepos');
if (ghReposEl) {
    (async function loadGitHubStats() {
        const username = 'avishkauchandrasiri';
        try {
            const [userRes, reposRes] = await Promise.all([
                fetch(`https://api.github.com/users/${username}`),
                fetch(`https://api.github.com/users/${username}/repos?per_page=100`),
            ]);

            if (!userRes.ok || !reposRes.ok) {
                throw new Error('GitHub API limit or error');
            }

            const user = await userRes.json();
            const repos = await reposRes.json();

            const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

            document.getElementById('ghRepos').textContent = user.public_repos ?? 0;
            document.getElementById('ghStars').textContent = totalStars;
            document.getElementById('ghFollowers').textContent = user.followers ?? 0;
            document.getElementById('ghFollowing').textContent = user.following ?? 0;

            const langCounts = {};
            repos.forEach((repo) => {
                if (repo.language) {
                    langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
                }
            });

            const sortedLangs = Object.entries(langCounts)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 6);

            const langsContainer = document.getElementById('ghLangs');
            if (sortedLangs.length > 0) {
                langsContainer.innerHTML = sortedLangs
                    .map(([lang, count]) => `<span class="tech-pill"><i class="fas fa-circle" style="font-size:0.6rem;"></i> ${lang} (${count})</span>`)
                    .join('');
            } else {
                langsContainer.innerHTML = '<span class="tech-pill">Java</span><span class="tech-pill">HTML</span><span class="tech-pill">CSS</span>';
            }
        } catch (err) {
            document.getElementById('ghRepos').textContent = '10+';
            document.getElementById('ghStars').textContent = '★';
            document.getElementById('ghFollowers').textContent = 'View';
            document.getElementById('ghFollowing').textContent = 'GitHub';
            document.getElementById('ghLangs').innerHTML =
                '<span class="tech-pill">Java</span><span class="tech-pill">HTML</span><span class="tech-pill">CSS</span><span class="tech-pill">JavaScript</span>';
        }
    })();
}
