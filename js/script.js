 // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        mobileMenu.classList.add('hidden');
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => {
      observer.observe(el);
    });

    // Course details data
    const courseDetails = {
      1: {
        title: "Complete Driver Training",
        description: "Our comprehensive 4-week driver training program follows the new NTSA curriculum. You'll receive both practical and theory lessons from NTSA-certified instructors, ensuring you're fully prepared for your driving test and the road ahead.",
        features: [
          "Duration: 4 weeks (1 month)",
          "Practical driving lessons",
          "Theory lessons (compulsory)",
          "NTSA-certified instructors",
          "New NTSA curriculum training",
          "All course materials included"
        ],
        price: "Ksh 20,500/-"
      },
      2: {
        title: "Refresher Classes",
        description: "Perfect for licensed drivers who want to brush up on their skills or regain confidence behind the wheel. Our refresher course helps you stay sharp and safe on the road.",
        features: [
          "Flexible weekly schedule",
          "Personalized instruction",
          "Focus on specific skills",
          "NTSA-certified instructors",
          "Practical driving sessions",
          "Confidence building exercises"
        ],
        price: "Ksh 5,000/- per week"
      },
      3: {
        title: "Endorsement Classes",
        description: "Upgrade your driving license to a new category with our specialized endorsement training. Whether you're moving to commercial vehicles or adding new vehicle classes, we've got you covered.",
        features: [
          "Category upgrade training",
          "Specialized vehicle instruction",
          "NTSA curriculum compliance",
          "Experienced instructors",
          "Practical and theory lessons",
          "Test preparation included"
        ],
        price: "Ksh 10,000/-"
      }
    };

    // Course modal functionality
    const courseModal = document.getElementById('course-modal');
    const closeCourseModal = document.getElementById('close-course-modal');
    const courseModalTitle = document.getElementById('course-modal-title');
    const courseModalDescription = document.getElementById('course-modal-description');
    const courseModalFeatures = document.getElementById('course-modal-features');
    const courseModalPrice = document.getElementById('course-modal-price');
    const courseModalBook = document.getElementById('course-modal-book');
    let selectedCourse = null;

    function openCourseModal(courseId) {
      const course = courseDetails[courseId];
      selectedCourse = courseId;
      
      courseModalTitle.textContent = course.title;
      courseModalDescription.textContent = course.description;
      courseModalPrice.textContent = course.price;
      
      courseModalFeatures.innerHTML = '';
      course.features.forEach(feature => {
        const li = document.createElement('li');
        li.className = 'flex items-start space-x-2';
        li.innerHTML = `<span class="text-green-600 font-bold">✓</span><span>${feature}</span>`;
        courseModalFeatures.appendChild(li);
      });
      
      courseModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeCourseModalFunc() {
      courseModal.classList.remove('active');
      document.body.style.overflow = '';
    }

    closeCourseModal.addEventListener('click', closeCourseModalFunc);
    
    courseModal.addEventListener('click', (e) => {
      if (e.target === courseModal) {
        closeCourseModalFunc();
      }
    });

    courseModalBook.addEventListener('click', () => {
      closeCourseModalFunc();
      openBookingModal(selectedCourse);
    });

    // Add click handlers to Learn More buttons
    document.querySelectorAll('.service-learn-more').forEach(button => {
      button.addEventListener('click', (e) => {
        const serviceId = e.target.getAttribute('data-service');
        openCourseModal(serviceId);
      });
    });

    // Booking modal functionality
    const bookingModal = document.getElementById('booking-modal');
    const closeModal = document.getElementById('close-modal');
    const bookingForm = document.getElementById('booking-form');
    const successMessage = document.getElementById('success-message');
    const ctaButton = document.getElementById('cta-button');
    const scheduleButton = document.querySelector('.contact-bg button');
    const courseTypeSelect = document.getElementById('course-type');

    function openBookingModal(preselectedCourse = null) {
      bookingModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      
      if (preselectedCourse) {
        const courseMap = {
          '1': 'beginner',
          '2': 'road-test',
          '3': 'defensive'
        };
        courseTypeSelect.value = courseMap[preselectedCourse];
      }
    }

    function closeBookingModal() {
      bookingModal.classList.remove('active');
      document.body.style.overflow = '';
      bookingForm.reset();
      successMessage.classList.add('hidden');
    }

    ctaButton.addEventListener('click', () => openBookingModal());
    scheduleButton.addEventListener('click', () => openBookingModal());
    closeModal.addEventListener('click', closeBookingModal);
    
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) {
        closeBookingModal();
      }
    });

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Show success message
      bookingForm.style.display = 'none';
      successMessage.classList.remove('hidden');
      
      // Close modal after 3 seconds
      setTimeout(() => {
        closeBookingModal();
        bookingForm.style.display = 'block';
      }, 3000);
    });

    // Loading screen
    window.addEventListener('load', () => {
      setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
      }, 1000);
    });
 
 (function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'99cc0360e0d94ec4',t:'MTc2Mjg0NTQ4MS4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();

