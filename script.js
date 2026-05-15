/* 
   STICKY HEADER
 */

const stickyHeader = document.getElementById("stickyHeader");

window.addEventListener("scroll", () => {
  if (window.scrollY > 120) {
    stickyHeader.classList.add("show");
  } else {
    stickyHeader.classList.remove("show");
  }
});


/*
   IMAGE CAROUSEL
*/

const images = [
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1200&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=1200&auto=format&fit=crop",

  "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1200&auto=format&fit=crop"
];

const mainImage = document.getElementById("mainImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const thumbs = document.querySelectorAll(".thumb");

let currentIndex = 0;

function updateImage(index) {
  currentIndex = index;
  mainImage.src = images[index];

  thumbs.forEach((thumb) => {
    thumb.classList.remove("active");
  });

  thumbs[index].classList.add("active");
}

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage(currentIndex);
});

thumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    updateImage(index);
  });
});


/* 
   IMAGE ZOOM
 */

const lens = document.getElementById("zoomLens");
const result = document.getElementById("zoomResult");

mainImage.addEventListener("mousemove", moveLens);
lens.addEventListener("mousemove", moveLens);

mainImage.addEventListener("mouseenter", () => {
  lens.style.display = "block";
  result.style.display = "block";

  result.style.backgroundImage = `url('${mainImage.src}')`;
});

mainImage.addEventListener("mouseleave", () => {
  lens.style.display = "none";
  result.style.display = "none";
});

function moveLens(e) {

  const rect = mainImage.getBoundingClientRect();

  let x = e.clientX - rect.left;
  let y = e.clientY - rect.top;

  let lensWidth = lens.offsetWidth / 2;
  let lensHeight = lens.offsetHeight / 2;

  x = x - lensWidth;
  y = y - lensHeight;

  if (x > mainImage.width - lens.offsetWidth) {
    x = mainImage.width - lens.offsetWidth;
  }

  if (x < 0) {
    x = 0;
  }

  if (y > mainImage.height - lens.offsetHeight) {
    y = mainImage.height - lens.offsetHeight;
  }

  if (y < 0) {
    y = 0;
  }

  lens.style.left = x + "px";
  lens.style.top = y + "px";

  const fx = result.offsetWidth / lens.offsetWidth;
  const fy = result.offsetHeight / lens.offsetHeight;

  result.style.backgroundSize =
    `${mainImage.width * fx}px ${mainImage.height * fy}px`;

  result.style.backgroundPosition =
    `-${x * fx}px -${y * fy}px`;
}



const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {

  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {

    faqItems.forEach((faq) => {

      if (faq !== item) {
        faq.classList.remove("active");

        faq.querySelector(".faq-answer").style.display = "none";
        faq.querySelector(".faq-icon").innerHTML = "⌄";
      }

    });

    const answer = item.querySelector(".faq-answer");
    const icon = item.querySelector(".faq-icon");

    if (item.classList.contains("active")) {

      item.classList.remove("active");
      answer.style.display = "none";
      icon.innerHTML = "⌄";

    } else {

      item.classList.add("active");
      answer.style.display = "block";
      icon.innerHTML = "⌃";

    }

  });

});



document.querySelectorAll(".faq-answer").forEach((answer, index) => {
  if (index !== 0) {
    answer.style.display = "none";
  }
});

nextBtn.addEventListener('click', () => {
    const card = wrapper.querySelector('.app-card');
    const step = card.offsetWidth + 24; // 24 is the gap from your CSS
    wrapper.scrollBy({ left: step, behavior: 'smooth' });
});


window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 600) { // Beyond first fold
        header.classList.add('sticky-active');
    } else {
        header.classList.remove('sticky-active');
    }
});

// 1. Tab Switching Logic
const tabs = document.querySelectorAll('.tab-btn');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Remove active class from all
    tabs.forEach(t => t.classList.remove('active'));
    // Add to clicked
    tab.classList.add('active');
    
    // In a real app, you would update the content here
    console.log(`Switching to: ${tab.dataset.target}`);
  });
});



const processSteps = [
    {
        title: "High-Grade Raw Material Selection",
        desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains roundness.",
        points: ["PE100 grade material", "Optimal molecular weight distribution"]
    },
];

// 1. Tab Switching Functionality
const tab = document.querySelectorAll('.tab-btn');
tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        // Toggle Active Class
        document.querySelector('.tab-btn.active').classList.remove('active');
        tab.classList.add('active');

        // Update Content dynamically [cite: 16]
        const data = processSteps[0]; // Logic for index-based data
        document.getElementById('stepTitle').innerText = tab.innerText + " Details";
    });
});

// 2. Sticky Header Implementation 
const sticky = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) { // Beyond first fold 
        sticky.classList.add('visible');
    } else {
        sticky.classList.remove('visible'); // Disappear when scrolling up [cite: 12]
    }
});



document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('#sticky-header');
    const firstFold = 600; // Trigger point for the header

    // 1. Sticky Header Functionality [cite: 9, 10]
    window.addEventListener('scroll', () => {
        if (window.scrollY > firstFold) {
            header.classList.add('header-visible'); // Appears scrolling beyond first fold [cite: 10]
        } else {
            header.classList.remove('header-visible'); // Disappears when scrolling back up [cite: 12]
        }
    });

    // 2. Carousel Interaction Logic
    const track = document.getElementById('testimonialTrack');
    
    // Optional: Auto-scroll or click-and-drag logic can be added here
    // for a fully interactive experience as per designs[cite: 16].
});



// 1. Sticky Header Functionality 
const initStickyHeader = () => {
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        // Appears when scrolling beyond first fold [cite: 10]
        if (window.scrollY > 600) { 
            header.classList.add('sticky-active');
        } else {
            // Disappears when scrolling back up [cite: 12]
            header.classList.remove('sticky-active');
        }
    });
};

// 2. Interactive Image Carousel [cite: 16]
const track = document.getElementById('carouselTrack');
const nextBtn1 = document.getElementById('nextBtn');
const prevBtn1 = document.getElementById('prevBtn');

let currentPosition = 0;

nextBtn1.addEventListener('click', () => {
    const cardWidth = document.querySelector('.carousel-card').offsetWidth + 24;
    currentPosition -= cardWidth;
    track.style.transform = `translateX(${currentPosition}px)`;
});

prevBtn1.addEventListener('click', () => {
    const cardWidth = document.querySelector('.carousel-card').offsetWidth + 24;
    currentPosition += cardWidth;
    track.style.transform = `translateX(${currentPosition}px)`;
});

// Initialize scripts
document.addEventListener('DOMContentLoaded', () => {
    // Note: Ensure your HTML has a <header> for the sticky logic to target
    if(document.querySelector('header')) initStickyHeader();
});

window.addEventListener('scroll', () => {
    const header = document.querySelector('header'); // Targets your main header
    const firstFoldHeight = 600; // Threshold for the first fold

    if (window.scrollY > firstFoldHeight) {
        // Appears when scrolling beyond first fold [cite: 10]
        header.classList.add('sticky-active');
    } else {
        // Disappears when scrolling back up [cite: 12]
        header.classList.remove('sticky-active');
    }
});

document.getElementById('quoteForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Basic animation for feedback
    const btn = this.querySelector('.submit-btn');
    const originalText = btn.innerText;
    
    btn.innerText = 'Sending...';
    btn.style.opacity = '0.7';
    btn.disabled = true;

    // Simulate an API call
    setTimeout(() => {
        alert('Thank you! Your request for a custom quote has been sent.');
        btn.innerText = originalText;
        btn.style.opacity = '1';
        btn.disabled = false;
        this.reset();
    }, 1500);
});

const emailInput = document.getElementById('email');
const submitBtn = document.getElementById('submitBtn');
const overlay = document.getElementById('modalOverlay');
const closeBtn = document.getElementById('closeModal');

// Enable button only if email is provided
emailInput.addEventListener('input', (e) => {
    if (e.target.value.includes('@')) {
        submitBtn.disabled = false;
        submitBtn.classList.add('active');
    } else {
        submitBtn.disabled = true;
        submitBtn.classList.remove('active');
    }
});

// Close modal logic
closeBtn.addEventListener('click', () => {
    overlay.style.display = 'none';
});

// Close modal on outside click
overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
        overlay.style.display = 'none';
    }
});

// Handle Form Submission
document.getElementById('catalogueForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Brochure link has been sent to your email!');
    overlay.style.display = 'none';
});


// Function to update copyright year automatically
document.addEventListener('DOMContentLoaded', () => {
    const copyrightBox = document.querySelector('.copyright');
    const currentYear = new Date().getFullYear();
    
    // Updates only if the year in text isn't current
    if (copyrightBox.innerText.includes('2025')) {
        copyrightBox.innerText = copyrightBox.innerText.replace('2025', currentYear);
    }
});