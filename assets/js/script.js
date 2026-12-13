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
    description: "Designed and developed an autonomous robot for entry into BT Young Scientist and Sci-Fest. A hands-on opportunity to bring programming, engineering and problem-solving together. It was a great learning experience to work on a project from start to finish, and to see the results of my work in action. I learned about the importance of testing and iterating on designs, as well as the joy I get from seeing my ideas come to life.",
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
    category: "DEVOPS PROJECT",
    context: "ASTRO · AWS",
    title: "Astro Blog\nCI/CD Pipeline",
    description: "Built an Astro-based sword blog and automated its delivery with GitHub Actions. The pipeline checks and tests the app, builds a Docker image, and deploys the container infrastructure to AWS using CDK, ECS, and CloudFront. I learned alot about the DevOps process, including continuous integration and continuous deployment, as well as how to use GitHub Actions, Docker, and AWS CDK to automate the delivery of a web application.",
    tags: ["Astro", "GitHub Actions", "Docker", "AWS CDK"],
    image: "assets/images/astroProject.png",
    imageAlt: "Screenshot of the Astro Sword Guide blog homepage.",
    footer: "View repository",
    link: "https://github.com/Dshirt11/cs4421-astro-blog",
    newTab: true,
    visual: "template",
    caption: "DEVOPS PROJECT"
  },
  {
    category: "COMPUTER ORGANISATION",
    context: "JAVA · LINUX",
    title: "Linux Hardware\nInspector",
    description: "Developed a Java tool in a group of students that reads CPU, memory, PCI, and USB information from Linux. It provides command-line reports and a Swing GUI with sortable, filterable tables, plus text and CSV exports and a multithreaded benchmark. It was a great learning experience to learn more about the inner workings of computer hardware and how to access it from software, as well as to work in a team to design and implement a complex project.",
    tags: ["Java", "Linux", "Swing GUI", "System Information"],
    image: "assets/images/compOrg.png",
    imageAlt: "Linux hardware inspector displaying a system hardware report.",
    footer: "View repository",
    link: "https://github.com/Dshirt11/CompOrgProject1.1",
    newTab: true,
    visual: "template",
    caption: "COMPUTER ORGANISATION"
  },
  {
    category: "LEARNING EXPERIENCE",
    context: "GUEST TALK",
    title: "Talk by\nBirgit Penzenstadler",
    description: [
      "A guest talk at the University of Limerick by ",
      { text: "Birgit Penzenstadler", href: "https://www.linkedin.com/in/birgit-penzenstadler/" },
      ", a professor of software engineering at California State University, sharing her experience and insights on identity, research, and positionality in the field of software engineering, how she has worked all over the world doing research that she enjoys. I realized how you can always find a way to do what you find interesting, as long as you are willing to work hard and be persistent."
    ],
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
    description: [{ text: "Eoin O'Brien", href: "https://www.linkedin.com/in/eoin-obrien/" }, " shared his experience in building startups, including the challenges and pivots, as well as the failures involved in building ventures. I learned that failure is a part of the process, and that it is important to learn from failures and to be persistent in pursuing your goals, and that it is important to be open to change and to be willing to pivot when necessary."],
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
    description: ["A University of Limerick talk by ", { text: "George Dierberger", href: "https://www.linkedin.com/in/george-dierberger-265ba571/" },
       " about innovation,doing everything right, still failing, and learning from setbacks. He talked about putting aside your ego, and being open to learning from others, and how to be resilient in the face of failure. When pitching ideas to investors, he learned that it is important to know what your audience concerns are and where they stand before ever pitching your idea so that you can address their concerns and show them how your idea is relevant to them."],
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
    description: ["A guest talk at the University of Limerick by ",  { text: "Brian Flynn", href: "https://www.linkedin.com/in/brianflynnsc/" }, "from", { text: "Shannonside Capital", href: "https://www.shannonsidecapital.com/" }, ", a venture capital firm, about how they invest in startups and what they look for in a startup. I learned that it is important to have a clear understanding of your market and your customers, and to be able to articulate your value proposition clearly and concisely."],
    tags: ["Business Analysis", "Finance", "Guest Talk"],
    footer: "University of Limerick",
    image: "assets/images/shannonCapital.jpeg",
    imageAlt: "A speaker presents a Shannonside Capital analysis to a class.",
    visual: "template",
    caption: "GUEST TALK"
  },
  {
    category: "LEARNING EXPERIENCE",
    context: "ISE WORKSHOP",
    title: "Interview\nSkills",
    description: ["An ISE workshop run by ", { text: "Sinead English", href: "https://www.linkedin.com/in/sineadenglish/" }, " on developing effective interview skills, including preparing for interviews, answering common questions, and presenting yourself professionally."],
    tags: ["Professional Development", "Communication", "Career Planning"],
    footer: "University of Limerick",
    image: "assets/images/sinead.jpg",
    imageAlt: "A speaker leads an ISE workshop about interview skills.",
    visual: "template",
    caption: "ISE WORKSHOP"
  }
];

const projectItems = projects.filter((item) => item.category !== "LEARNING EXPERIENCE");
const talkItems = projects.filter((item) => item.category === "LEARNING EXPERIENCE");

const createProjectCard = (project, index, total, itemLabel, isCarouselSlide = true) => {
  const element = document.createElement("article");
  element.className = `project-card${isCarouselSlide ? " project-slide" : ""}`;
  element.setAttribute("aria-label", `${itemLabel} ${index + 1} of ${total}`);
  element.setAttribute("aria-hidden", String(isCarouselSlide));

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

  const title = document.createElement(isCarouselSlide ? "h3" : "h2");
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

const allProjectsGrid = document.querySelector("#all-projects-grid");
if (allProjectsGrid) {
  projectItems.forEach((project, index) => {
    const card = createProjectCard(project, index, projectItems.length, "Project", false);
    allProjectsGrid.append(card);
    const description = card.querySelector(".project-info > p");
    const updateDescriptionFocus = () => {
      description.tabIndex = description.scrollHeight > description.clientHeight + 1 ? 0 : -1;
    };
    updateDescriptionFocus();
    window.addEventListener("resize", updateDescriptionFocus);
  });
}

const initializeCarousel = (carousel, items, itemLabel) => {
  const track = carousel.querySelector(".project-track");
  const dotsContainer = carousel.querySelector(".project-dots");
  items.forEach((project, index) => {
    track.append(createProjectCard(project, index, items.length, itemLabel));

    const dot = document.createElement("button");
    dot.className = `project-dot${index === 0 ? " is-active" : ""}`;
    dot.type = "button";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-selected", String(index === 0));
    dot.setAttribute("aria-label", `Show ${itemLabel} ${index + 1}`);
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
};

document.querySelectorAll(".project-carousel").forEach((carousel) => {
  const isTalksCarousel = carousel.dataset.collection === "talks";
  initializeCarousel(
    carousel,
    isTalksCarousel ? talkItems : projectItems,
    isTalksCarousel ? "Talk" : "Project"
  );
});
