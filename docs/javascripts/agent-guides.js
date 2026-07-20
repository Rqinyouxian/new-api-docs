(() => {
  const revealAgentSteps = () => {
    const steps = [...document.querySelectorAll('[data-agent-step]')]
    if (steps.length === 0) return

    steps.forEach((step, index) => {
      step.style.setProperty('--agent-delay', `${index * 110}ms`)
    })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      steps.forEach((step) => step.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.16 }
    )

    steps.forEach((step) => observer.observe(step))
  }

  if (typeof document$ !== 'undefined') {
    document$.subscribe(revealAgentSteps)
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', revealAgentSteps, { once: true })
  } else {
    revealAgentSteps()
  }
})()
