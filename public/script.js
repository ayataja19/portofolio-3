// Mobile Menu Toggle
const navToggle = document.getElementById("navToggle")
const navMenu = document.getElementById("navMenu")

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("active")
  navMenu.classList.toggle("active")
})

// Close menu when clicking on a link
const navLinks = document.querySelectorAll(".nav-link")
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("active")
    navMenu.classList.remove("active")
  })
})

// Smooth Scrolling untuk navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Scroll Animation - Fade In Elements
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 0.6s ease forwards"
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe project cards dan skill items
document.querySelectorAll(".project-card, .skill-category, .stat-item").forEach((el) => {
  el.style.opacity = "0"
  observer.observe(el)
})

// Form Validation dan Submit
const contactForm = document.getElementById("contactForm")

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const name = document.getElementById("name").value.trim()
    const email = document.getElementById("email").value.trim()
    const message = document.getElementById("message").value.trim()

    // Validasi form
    if (!name || !email || !message) {
      alert("Semua field harus diisi!")
      return
    }

    if (!isValidEmail(email)) {
      alert("Email tidak valid!")
      return
    }

    // Simulasi submit (ganti dengan API call yang sebenarnya)
    console.log("[v0] Form submitted:", { name, email, message })
    alert("Terima kasih! Pesan Anda telah dikirim.")
    contactForm.reset()
  })
}

// Email validation function
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Progress bar animation
const progressBars = document.querySelectorAll(".progress")
const skillsSection = document.getElementById("skills")

if (skillsSection) {
  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          progressBars.forEach((bar) => {
            const width = bar.style.width
            bar.style.width = "0"
            setTimeout(() => {
              bar.style.transition = "width 1s ease"
              bar.style.width = width
            }, 100)
          })
          skillsObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.5 },
  )

  skillsObserver.observe(skillsSection)
}

// Active navigation link highlight
window.addEventListener("scroll", () => {
  let current = ""

  document.querySelectorAll("section").forEach((section) => {
    const sectionTop = section.offsetTop
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active")
    }
  })
})

// Add active class styling
const style = document.createElement("style")
style.textContent = `
    .nav-link.active {
        color: var(--primary);
        border-bottom: 2px solid var(--primary);
    }
`
document.head.appendChild(style)

console.log("[v0] Portfolio JavaScript loaded successfully")
