const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuToggle.focus();
    }
  });
}

const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle?.querySelector(".theme-icon");
const themeLabel = themeToggle?.querySelector(".theme-label");
const savedTheme = localStorage.getItem("personal-website-theme");
const initialTheme = savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
const themeColor = document.querySelector('meta[name="theme-color"]');

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  if (themeToggle && themeIcon && themeLabel) {
    const isDark = theme === "dark";
    themeIcon.textContent = isDark ? "☀" : "☾";
    themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  }
  if (themeColor) {
    themeColor.content = theme === "dark" ? "#121915" : "#17231f";
  }
};

applyTheme(initialTheme);
themeToggle?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("personal-website-theme", nextTheme);
  applyTheme(nextTheme);
});

const currentYear = document.querySelector("#current-year");
if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

// Add or edit projects here. To add a photo, include image and imageAlt (for example: "images/project.jpg").
const projects = [
  {
    category: "COMPETITION PROJECT",
    context: "BTYS & SCI-FEST",
    title: "Autonomous\nRobot Project",
    description: "Designed and developed an autonomous robot for entry into BT Young Scientist and Sci-Fest. A hands-on opportunity to bring programming, engineering and problem-solving together.",
    tags: ["Robotics", "Programming", "Engineering"],
    footer: "BT Young Scientist & Sci-Fest",
    image: "assets/images/robot.jpeg",
    imageAlt: "photo of the robot in a maze",
    visual: "robot",
    caption: "AUTONOMY IN PROGRESS"
  },
  {
    category: "Whop Hackathon",
    context: "Hackathon",
    title: "First\nHackathon",
    description: [
      "Participated in my first hackathon held in our very own ISE building by ",
      { text: "John Hill", href: "https://www.linkedin.com/in/msuaajohn/" },
      ", I designed my own website idea and built it using whop.com, creating a story tracker for authors to easily design their world and keep track of their characters, and pitched it to my class. I gained experience in rapid prototyping, design thinking, and presenting projects."
    ],
    tags: ["Whop", "Project Design", "Rapid Prototyping"],
    footer: "My Prototype",
    link: "https://your-world-planner.whop.site/",
    newTab: true,
    image: "assets/images/whopHackathon.jpeg",
    imageAlt: "group photo of the whop hackathon",
    visual: "template",
    caption: "WHOP HACKATHON"
  },
  {
    category: "Tines Hackathon",
    context: "Hackathon",
    title: "Tines\nHackathon",
    description: [
      "Participated in a hackathon hosted by Tines in our ISE building, lead by two former ISE students, ",
      { text: "Eoghan O'Mahony", href: "https://www.linkedin.com/in/eoghan-o-mahony1/" }, "and ",
      { text: "Conor Callanan", href: "https://www.linkedin.com/in/conor-callanan-767618253/" },
      ". It was a great opportunity to learn about the Tines platform and how to use it to automate tasks and processes, as well as to meet two former ISE students who are now working in the tech industry. During the hackathon, my team designed an event planner designed for easy use to sell tickets and track participation for events using Tines 3b. I gained experience in working in a team, and in pitching projects to a panel of judges, and learned the importance of everyone having an understanding of what other team members are working on and how it all fits together."
    ],
    tags: ["Tines", "Project Design", "Teamwork"],
    image: "assets/images/tinesHackathon.jpg",
    imageAlt: "group photo of the tines hackathon",
    visual: "template",
    caption: "TINES HACKATHON"
  },
  {
    category: "LEARNING EXPERIENCE",
    context: "GUEST TALK",
    title: "Tool\nPositionality",
    description: "A guest session at the University of Limerick exploring positionality and identity in the context of research, engineering, and wellbeing.",
    tags: ["Identity", "Research", "Guest Talk"],
    footer: "University of Limerick",
    image: "assets/images/brirgit.jpg",
    imageAlt: "A speaker presents a positionality statement to a lecture hall.",
    visual: "template",
    caption: "GUEST TALK"
  },
  {
    category: "LEARNING EXPERIENCE",
    context: "CAREERSLAB",
    title: "Problems,\nPivots, Profits",
    description: "Eoin O'Brien shared lessons from ten years of starting things during a University of Limerick CareersLab session, including the challenges and pivots involved in building ventures.",
    tags: ["CareersLab", "Entrepreneurship", "Guest Talk"],
    footer: "University of Limerick",
    image: "assets/images/eoin.jpg",
    imageAlt: "Eoin O'Brien presents a talk titled Problems, Pivots, Profits.",
    visual: "template",
    caption: "CAREERSLAB TALK"
  },
  {
    category: "LEARNING EXPERIENCE",
    context: "GUEST TALK",
    title: "How to Do\nEverything Right",
    description: "A University of Limerick talk by George Dierberger about doing everything right, still failing, and learning from setbacks.",
    tags: ["Learning", "Resilience", "Guest Talk"],
    footer: "University of Limerick",
    image: "assets/images/george.jpg",
    imageAlt: "George Dierberger presents a talk to students at the University of Limerick.",
    visual: "template",
    caption: "GUEST TALK"
  },
  {
    category: "LEARNING EXPERIENCE",
    context: "GUEST TALK",
    title: "Shannonside\nCapital",
    description: "A campus guest talk discussing misconceptions in SCA analysis, using Shannonside Capital as its case study.",
    tags: ["Business Analysis", "Finance", "Guest Talk"],
    footer: "University of Limerick",
    image: "assets/images/shannonCapital.jpeg",
    imageAlt: "A speaker presents a Shannonside Capital analysis to a class.",
    visual: "template",
    caption: "CAMPUS TALK"
  },
  {
    category: "LEARNING EXPERIENCE",
    context: "ISE WORKSHOP",
    title: "Build a Student\nProfile",
    description: "An ISE workshop on building a clear student profile, connecting with people and organisations, contributing, and protecting a digital footprint.",
    tags: ["Professional Profile", "Networking", "Digital Privacy"],
    footer: "University of Limerick",
    image: "assets/images/sinead.jpg",
    imageAlt: "A speaker leads an ISE workshop about student profiles and professional networking.",
    visual: "template",
    caption: "ISE WORKSHOP"
  },
  {
    category: "PROJECT TEMPLATE",
    context: "COMING SOON",
    title: "Your Next\nProject",
    description: "Replace this card with a new project. Add a short description, the technologies used, the role you played and the result or lesson gained.",
    tags: ["Technology", "Skill", "Category"],
    footer: "Add project name or link",
    visual: "template",
    caption: "ADD YOUR NEXT PROJECT"
  }
];

const createProjectCard = (project, index) => {
  const element = document.createElement("article");
  element.className = "project-card project-slide";
  element.setAttribute("aria-label", `Project ${index + 1} of ${projects.length}`);
  element.setAttribute("aria-hidden", "true");

  const visual = document.createElement("div");
  visual.className = `project-visual${project.visual === "web" ? " project-visual-web" : ""}${project.visual === "template" ? " project-visual-template" : ""}`;

  if (project.image) {
    visual.classList.add("has-image");
    const image = document.createElement("img");
    image.className = "project-image";
    image.src = project.image;
    image.alt = project.imageAlt || `${project.title.replace(/\n/g, " ")} project`;
    image.draggable = false;
    visual.append(image);
  } else {
    visual.setAttribute("aria-hidden", "true");
    visual.insertAdjacentHTML("beforeend", `
      <div class="project-grid"></div>
      <div class="project-ring ring-outer"></div>
      <div class="project-ring ring-inner"></div>
    `);

    if (project.visual === "robot") {
      visual.insertAdjacentHTML("beforeend", `
        <svg class="project-bot" viewBox="0 0 200 200">
          <path d="M64 71h72a17 17 0 0 1 17 17v50a19 19 0 0 1-19 19H66a19 19 0 0 1-19-19V88a17 17 0 0 1 17-17Z"/>
          <path d="M100 71V49m0 0a14 14 0 1 0 0-28 14 14 0 0 0 0 28Zm-41 42h82v33H59z"/>
          <circle cx="79" cy="106" r="5"/>
          <circle cx="121" cy="106" r="5"/>
          <path d="M88 121c7 7 17 7 24 0M47 98l-19 12v18l19 8m106-38 19 12v18l-19 8M66 157v14m68-14v14"/>
        </svg>
      `);
    } else if (project.visual === "web") {
      visual.insertAdjacentHTML("beforeend", `
        <div class="code-window">
          <div class="code-window-bar"><span></span><span></span><span></span></div>
          <div class="code-lines"><span></span><span></span><span></span><span></span><span></span></div>
        </div>
      `);
    } else {
      const mark = document.createElement("div");
      mark.className = "template-mark";
      mark.innerHTML = `<span>PROJECT</span><strong>${String(index + 1).padStart(2, "0")}</strong>`;
      visual.append(mark);
    }
  }

  const caption = document.createElement("span");
  caption.className = "visual-caption";
  caption.append(document.createTextNode(project.caption || ""));
  caption.insertAdjacentHTML("beforeend", ' <span aria-hidden="true">✳</span>');
  visual.append(caption);
  element.append(visual);

  const info = document.createElement("div");
  info.className = "project-info";

  const topline = document.createElement("div");
  topline.className = "project-topline";
  for (const text of [project.category, project.context]) {
    const label = document.createElement("span");
    label.textContent = text;
    topline.append(label);
  }
  info.append(topline);

  const title = document.createElement("h3");
  project.title.split("\n").forEach((line, lineIndex) => {
    if (lineIndex) title.append(document.createElement("br"));
    title.append(document.createTextNode(line));
  });
  info.append(title);

  const description = document.createElement("p");
  const descriptionParts = Array.isArray(project.description) ? project.description : [project.description];
  descriptionParts.forEach((part) => {
    if (typeof part === "string") {
      description.append(document.createTextNode(part));
    } else {
      const link = document.createElement("a");
      link.className = "project-inline-link";
      link.href = part.href;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = part.text;
      description.append(link);
    }
  });
  info.append(description);

  const tags = document.createElement("div");
  tags.className = "project-tags";
  project.tags.forEach((text) => {
    const tag = document.createElement("span");
    tag.textContent = text;
    tags.append(tag);
  });
  info.append(tags);

  const footer = document.createElement(project.link ? "a" : "div");
  footer.className = "project-footer";
  footer.append(document.createTextNode(project.footer || ""));
  footer.insertAdjacentHTML("beforeend", '<span aria-hidden="true">↗</span>');
  if (project.link) {
    footer.href = project.link;
    footer.target = project.newTab ? "_blank" : "_self";
    if (project.newTab) {
      footer.rel = "noreferrer";
    }
  }
  info.append(footer);
  element.append(info);
  return element;
};

const carousel = document.querySelector(".project-carousel");
if (carousel) {
  const track = carousel.querySelector(".project-track");
  const dotsContainer = carousel.querySelector(".project-dots");
  projects.forEach((project, index) => {
    track.append(createProjectCard(project, index));

    const dot = document.createElement("button");
    dot.className = `project-dot${index === 0 ? " is-active" : ""}`;
    dot.type = "button";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-selected", String(index === 0));
    dot.setAttribute("aria-label", `Show project ${index + 1}`);
    dotsContainer.append(dot);
  });

  const originalSlides = [...track.querySelectorAll(".project-slide")];
  const firstClone = originalSlides[0].cloneNode(true);
  const lastClone = originalSlides[originalSlides.length - 1].cloneNode(true);

  firstClone.classList.add("project-clone");
  lastClone.classList.add("project-clone");
  firstClone.setAttribute("aria-hidden", "true");
  lastClone.setAttribute("aria-hidden", "true");
  firstClone.inert = true;
  lastClone.inert = true;

  track.prepend(lastClone);
  track.append(firstClone);

  const slides = [...track.querySelectorAll(".project-slide")];
  const dots = [...carousel.querySelectorAll(".project-dot")];
  const previousButton = carousel.querySelector(".project-prev");
  const nextButton = carousel.querySelector(".project-next");
  let activeIndex = 0;
  let positionIndex = 1;
  let dragStartX = 0;
  let dragOffset = 0;
  let dragging = false;

  const getStep = () => {
    const slideWidth = slides[0]?.getBoundingClientRect().width || 0;
    const gap = Number.parseFloat(getComputedStyle(track).gap) || 0;
    return slideWidth + gap;
  };

  const getCenteredOffset = (position) => {
    const slideWidth = slides[position]?.getBoundingClientRect().width || 0;
    return (carousel.clientWidth - slideWidth) / 2;
  };

  const updateClasses = () => {
    let moveFocusToDot = false;
    originalSlides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      if (!isActive && slide.contains(document.activeElement)) {
        moveFocusToDot = true;
      }
      slide.classList.toggle("is-active", isActive);
      slide.inert = !isActive;
      slide.setAttribute("aria-hidden", String(!isActive));
    });

    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeIndex;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-selected", String(isActive));
      dot.tabIndex = isActive ? 0 : -1;
    });

    if (moveFocusToDot) {
      dots[activeIndex].focus();
    }
  };

  const updateDescriptionFocus = () => {
    originalSlides.forEach((slide) => {
      const description = slide.querySelector(".project-info > p");
      description.tabIndex = description.scrollHeight > description.clientHeight + 1 ? 0 : -1;
    });
  };

  const setPosition = (position, animate = true) => {
    positionIndex = position;
    track.style.transition = animate ? "" : "none";
    const offset = getCenteredOffset(position);
    track.style.transform = `translate3d(${offset - position * getStep()}px, 0, 0)`;
  };

  const showSlide = (index) => {
    if (index < 0) {
      activeIndex = originalSlides.length - 1;
      positionIndex = 0;
    } else if (index >= originalSlides.length) {
      activeIndex = 0;
      positionIndex = slides.length - 1;
    } else {
      activeIndex = index;
      positionIndex = activeIndex + 1;
    }

    updateClasses();
    setPosition(positionIndex);
  };

  const normalizePosition = () => {
    if (positionIndex === 0) {
      setPosition(originalSlides.length, false);
    } else if (positionIndex === slides.length - 1) {
      setPosition(1, false);
    }
  };

  track.addEventListener("transitionend", (event) => {
    if (event.target === track && event.propertyName === "transform") {
      normalizePosition();
    }
  });

  previousButton?.addEventListener("click", () => showSlide(activeIndex - 1));
  nextButton?.addEventListener("click", () => showSlide(activeIndex + 1));

  dots.forEach((dot, dotIndex) => {
    dot.addEventListener("click", () => showSlide(dotIndex));
  });

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + 1);
    }
  });

  carousel.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button, a")) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragging = true;
    dragStartX = event.clientX;
    dragOffset = 0;
    carousel.classList.add("is-dragging");
    carousel.setPointerCapture(event.pointerId);
  });

  carousel.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    dragOffset = event.clientX - dragStartX;
    const baseOffset = getCenteredOffset(positionIndex) - positionIndex * getStep();
    track.style.transform = `translate3d(${baseOffset + dragOffset}px, 0, 0)`;
  });

  const finishDrag = (event) => {
    if (!dragging) return;
    dragging = false;
    carousel.classList.remove("is-dragging");

    if (Math.abs(dragOffset) > 70) {
      showSlide(activeIndex + (dragOffset < 0 ? 1 : -1));
    } else {
      showSlide(activeIndex);
    }

    if (carousel.hasPointerCapture(event.pointerId)) {
      carousel.releasePointerCapture(event.pointerId);
    }
  };

  carousel.addEventListener("pointerup", finishDrag);
  carousel.addEventListener("pointercancel", finishDrag);
  window.addEventListener("resize", () => {
    showSlide(activeIndex);
    updateDescriptionFocus();
  });

  showSlide(0);
  updateDescriptionFocus();
}
