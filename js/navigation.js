
// Navigation Elements
const navGroups = document.querySelectorAll('.nav-group');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const mobileScreen = window.matchMedia('(max-width: 900px)');

// Close All Dropdowns
function closeNavGroups() {
    navGroups.forEach(group => {
        group.open = false;
    });
}

// Open or Close Mobile Menu
function setMobileMenu(isOpen) {
    navLinks.classList.toggle('is-open', isOpen);

    navToggle.setAttribute('aria-expanded', String(isOpen));

    navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation' : 'Open navigation'
    );

    if (!isOpen) {
        closeNavGroups();
    }
}

// Hamburger Click
navToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = navLinks.classList.contains('is-open');
    setMobileMenu(!isOpen);
});


// Allow Only One Dropdown Open
navGroups.forEach(group => {
    group.addEventListener('toggle', () => {
        if (group.open) {
            navGroups.forEach(other => {
                if (other !== group) {
                    other.open = false;
                }
            });
        }
    });
});

// Close Menu When Clicking Outside or Selecting a Link
document.addEventListener('click', event => {
    const insideNav = event.target.closest('header nav');
    const selectedLink = event.target.closest('header nav a');

    if (!event.target.closest('.nav-group') || selectedLink) {
        closeNavGroups();
    }

    if (mobileScreen.matches && (!insideNav || selectedLink)) {
        setMobileMenu(false);
    }
});

// Close Menu Using Escape
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        const opened = document.querySelector('.nav-group[open]');

        if (opened) {
            closeNavGroups();
            opened.querySelector('summary')?.focus();
        } else if (navLinks.classList.contains('is-open')) {
            setMobileMenu(false);
            navToggle.focus();
        }
    }
});

// Reset Navigation When Screen Size Changes
mobileScreen.addEventListener('change', () => {
    setMobileMenu(false);
});
