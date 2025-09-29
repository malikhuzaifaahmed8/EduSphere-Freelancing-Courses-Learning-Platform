
    // Check for existing user on page load
    document.addEventListener('DOMContentLoaded', function() {
      const user = localStorage.getItem('user');
      const profileContainer = document.getElementById('profile-container');
      const signupBtn = document.getElementById('signup-btn');
      
      if (user) {
        const userData = JSON.parse(user);
        document.getElementById('profile-name').textContent = userData.name;
        profileContainer.style.display = 'flex';
        signupBtn.style.display = 'none';
      } else {
        profileContainer.style.display = 'none';
        signupBtn.style.display = 'block';
      }
      
      // Initialize other components
      initSlider();
      setupSearch();
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
      const navbar = document.querySelector('.navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    // Slider functionality
    function initSlider() {
      const slides = document.querySelectorAll('.slide');
      const sliderTrack = document.querySelector('.slider-track');
      const prevBtn = document.querySelector('.slider-arrow.prev');
      const nextBtn = document.querySelector('.slider-arrow.next');
      let currentSlide = 0;
      let slideInterval;
      
      // Initialize slider
      slides.forEach((slide, index) => {
        if (index !== currentSlide) {
          slide.classList.remove('active');
        }
      });
      
      startSlideShow();
      
      // Start automatic slideshow
      function startSlideShow() {
        slideInterval = setInterval(() => {
          nextSlide();
        }, 10000);
      }
      
      // Go to specific slide
      function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        slides[index].classList.add('active');
        sliderTrack.style.transform = `translateX(-${index * 100}%)`;
        currentSlide = index;
      }
      
      // Next slide
      function nextSlide() {
        clearInterval(slideInterval);
        const nextIndex = (currentSlide + 1) % slides.length;
        goToSlide(nextIndex);
        startSlideShow();
      }
      
      // Previous slide
      function prevSlide() {
        clearInterval(slideInterval);
        const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        goToSlide(prevIndex);
        startSlideShow();
      }
      
      // Event listeners
      prevBtn.addEventListener('click', prevSlide);
      nextBtn.addEventListener('click', nextSlide);
      
      // Pause slideshow on hover
      const slider = document.querySelector('.hero-slider');
      slider.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
      });
      
      slider.addEventListener('mouseleave', () => {
        startSlideShow();
      });
    }
    
    // Modal functionality
    const signupBtn = document.getElementById('signup-btn');
    const signupModal = document.getElementById('signup-modal');
    const closeModal = document.querySelector('.close-modal');
    const signupForm = document.getElementById('signup-form');
    const profileContainer = document.getElementById('profile-container');
    const logoutBtn = document.getElementById('logout-btn');
    
    // Open modal
    signupBtn.addEventListener('click', () => {
      signupModal.classList.add('active');
    });
    
    // Close modal
    closeModal.addEventListener('click', () => {
      signupModal.classList.remove('active');
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
      if (e.target === signupModal) {
        signupModal.classList.remove('active');
      }
    });
    
    // Form submission
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      
      // Save user data to localStorage
      const userData = { name, email };
      localStorage.setItem('user', JSON.stringify(userData));
      
      // Update UI
      document.getElementById('profile-name').textContent = name;
      profileContainer.style.display = 'flex';
      signupBtn.style.display = 'none';
      
      alert(`Thank you for signing up, ${name}! A confirmation email has been sent to ${email}.`);
      signupModal.classList.remove('active');
      signupForm.reset();
    });
    
    // Logout functionality
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('user');
      profileContainer.style.display = 'none';
      signupBtn.style.display = 'block';
      alert('You have been logged out successfully.');
    });
    
    // Search functionality
    function setupSearch() {
      const searchIcon = document.querySelector('.search-icon');
      const searchBar = document.querySelector('.search-bar');
      
      searchIcon.addEventListener('click', () => {
        searchBar.classList.toggle('active');
      });
      
      // Close search when clicking outside
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container') && !e.target.closest('.search-bar')) {
          searchBar.classList.remove('active');
        }
      });
    }



// Wait for DOM to be fully loaded before executing
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent event from bubbling up
            mobileMenu.classList.toggle('active');
            mobileMenuBtn.innerHTML = mobileMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });

        // Mobile dropdown functionality
        const mobileDropdownBtns = document.querySelectorAll('.mobile-dropdown-btn');

        mobileDropdownBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent event from bubbling up
                const dropdownContent = btn.nextElementSibling;
                btn.classList.toggle('active');
                if (dropdownContent) {
                    dropdownContent.classList.toggle('active');
                }
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (mobileMenu.classList.contains('active')) {
                if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                    mobileMenu.classList.remove('active');
                    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                    
                    // Also close any open dropdowns
                    mobileDropdownBtns.forEach(btn => {
                        btn.classList.remove('active');
                        const dropdownContent = btn.nextElementSibling;
                        if (dropdownContent) {
                            dropdownContent.classList.remove('active');
                        }
                    });
                }
            }
        });
    }
});


        // Add subtle animation to cards when they come into view
        document.addEventListener('DOMContentLoaded', function() {
            const cards = document.querySelectorAll('.feature-card');
            
            cards.forEach((card, index) => {
                // Add delay for staggered animation
                card.style.transitionDelay = `${index * 0.1}s`;
                
                // Add mouseover effect for icon
                card.addEventListener('mouseover', function() {
                    const icon = this.querySelector('.feature-icon i');
                    icon.style.transition = 'transform 0.3s ease';
                    icon.style.transform = 'rotate(5deg)';
                });
                
                card.addEventListener('mouseout', function() {
                    const icon = this.querySelector('.feature-icon i');
                    icon.style.transform = 'rotate(0deg)';
                });
            });
        });

  // Stats counter animation
function initStatsCounter() {
    const statElements = document.querySelectorAll('.stat-number');
    const statsSection = document.querySelector('.stats');
    let animationTriggered = false;

    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value.toLocaleString();
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    function handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animationTriggered) {
                animationTriggered = true;
                
                statElements.forEach(el => {
                    const target = parseInt(el.getAttribute('data-count'));
                    animateValue(el, 0, target, 2000);
                    
                    // Add animation class for visual effect
                    el.style.animation = "countUp 0.8s ease-out forwards";
                });
            }
        });
    }

    // Create observer
    const observer = new IntersectionObserver(handleIntersection, {
        threshold: 0.5
    });

    // Observe the stats section
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initStatsCounter);



        // Mobile Menu Toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const navList = document.querySelector('.nav-list');
        
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navList.classList.toggle('active');
            
            // Toggle body scroll when mobile menu is open
            if (navList.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Close mobile menu when clicking on a nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navList.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Sticky Header on Scroll with Animation
        const header = document.querySelector('.main-header');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            // Show/hide back to top button
            const backToTop = document.querySelector('.back-to-top');
            if (window.scrollY > 300) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        });
        
        // Course Tab Functionality
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked button
                button.classList.add('active');
                
                // Show corresponding content
                const tabId = button.getAttribute('data-tab');
                document.getElementById(tabId).classList.add('active');
            });
        });
        
        // Animate stats counter
        const statNumbers = document.querySelectorAll('.stat-number');
        const statsSection = document.querySelector('.stats');
        
        function animateStats() {
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-count'));
                const suffix = stat.textContent.includes('+') ? '+' : '';
                const duration = 2000; // Animation duration in ms
                const step = target / (duration / 16); // 60fps
                let current = 0;
                
                const counter = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        clearInterval(counter);
                        stat.textContent = target.toLocaleString() + suffix;
                    } else {
                        stat.textContent = Math.floor(current).toLocaleString() + suffix;
                    }
                }, 16);
            });
        }
        
        // Intersection Observer for stats animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Advanced Header Animation
        function animateHeader() {
            const header = document.querySelector('.main-header');
            header.style.animation = 'headerSlideDown 0.8s ease-out forwards';
        }
        
        // Run header animation after page load
        window.addEventListener('load', animateHeader);
        
        // Course Card Hover Effect Enhancement
        const courseCards = document.querySelectorAll('.course-card');
        
        courseCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
        
        // Testimonial Slider Animation
        const testimonialSlider = document.querySelector('.testimonial-slider');
        let isDown = false;
        let startX;
        let scrollLeft;
        
        testimonialSlider.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - testimonialSlider.offsetLeft;
            scrollLeft = testimonialSlider.scrollLeft;
        });
        
        testimonialSlider.addEventListener('mouseleave', () => {
            isDown = false;
        });
        
        testimonialSlider.addEventListener('mouseup', () => {
            isDown = false;
        });
        
        testimonialSlider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - testimonialSlider.offsetLeft;
            const walk = (x - startX) * 2;
            testimonialSlider.scrollLeft = scrollLeft - walk;
        });
        
        // Add touch support for testimonial slider
        testimonialSlider.addEventListener('touchstart', (e) => {
            isDown = true;
            startX = e.touches[0].pageX - testimonialSlider.offsetLeft;
            scrollLeft = testimonialSlider.scrollLeft;
        });
        
        testimonialSlider.addEventListener('touchend', () => {
            isDown = false;
        });
        
        testimonialSlider.addEventListener('touchmove', (e) => {
            if (!isDown) return;
            const x = e.touches[0].pageX - testimonialSlider.offsetLeft;
            const walk = (x - startX) * 2;
            testimonialSlider.scrollLeft = scrollLeft - walk;
        });
        
        // Newsletter Form Submission
        const newsletterForm = document.querySelector('.newsletter-form');
        
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            
            // Simple validation
            if (emailInput.value && emailInput.value.includes('@')) {
                // Here you would typically send the data to your server
                // For demo purposes, we'll just show an alert
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address');
            }
        });
        
        // Add animation to elements when they come into view
        const animateOnScroll = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { threshold: 0.1 });
        
        document.querySelectorAll('.feature-card, .course-card, .blog-card, .testimonial-card').forEach(card => {
            animateOnScroll.observe(card);
        });



  // Mobile menu toggle functionality
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    mobileMenuBtn.innerHTML = mobileMenu.classList.contains('active') ? 
      '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
  });

  // Mobile dropdown functionality
  const mobileDropdownBtns = document.querySelectorAll('.mobile-dropdown-btn');
  
  mobileDropdownBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      const dropdownContent = btn.nextElementSibling;
      dropdownContent.classList.toggle('active');
    });
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Search bar toggle
  const searchIcon = document.querySelector('.search-icon');
  const searchBar = document.querySelector('.search-bar');
  
  searchIcon.addEventListener('click', () => {
    searchBar.classList.toggle('active');
  });

  // Close search when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      searchBar.classList.remove('active');
    }
  });











  // Tab functionality
        document.addEventListener('DOMContentLoaded', function() {
            const tabButtons = document.querySelectorAll('.tab-btn');
            const courseCards = document.querySelectorAll('.course-card');
            
            // Add click event to each tab button
            tabButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const tab = this.getAttribute('data-tab');
                    
                    // Update active button
                    tabButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Filter courses
                    courseCards.forEach(card => {
                        const cardCategory = card.getAttribute('data-category');
                        
                        if (tab === 'all' || cardCategory === tab) {
                            card.style.display = 'block';
                            
                            // Add animation to reappearing cards
                            card.style.animation = 'fadeUp 0.6s forwards';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
            
            // Course card hover effect enhancement
            courseCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-10px)';
                    this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.15)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                    this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
                });
            });
        });





         // Search functionality
    function setupSearch() {
        const searchIcon = document.querySelector('.search-icon');
        const searchBar = document.querySelector('.search-bar');
        const searchInput = document.getElementById('search-input');
        const searchResults = document.getElementById('search-results');
        
        // Search data - this would normally come from your backend
        const searchData = [
            { id: 'home', title: 'Home', type: 'page' },
            { id: 'web-development', title: 'Web Development', type: 'course' },
            { id: 'mobile-development', title: 'Mobile Development', type: 'course' },
            { id: 'data-science', title: 'Data Science', type: 'course' },
            { id: 'business-analytics', title: 'Business Analytics', type: 'course' },
            { id: 'ui-ux-design', title: 'UI/UX Design', type: 'course' },
            { id: 'lms', title: 'Learning Management System', type: 'page' },
            { id: 'about', title: 'About Us', type: 'page' },
            { id: 'contact', title: 'Contact Us', type: 'page' }
        ];
        
        // Toggle search bar
        searchIcon.addEventListener('click', () => {
            searchBar.classList.toggle('active');
            if (searchBar.classList.contains('active')) {
                searchInput.focus();
            }
        });
        
        // Handle search input
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            searchResults.innerHTML = '';
            
            if (query.length > 0) {
                const results = searchData.filter(item => 
                    item.title.toLowerCase().includes(query)
                );
                
                if (results.length > 0) {
                    results.forEach(result => {
                        const resultItem = document.createElement('div');
                        resultItem.className = 'search-result-item';
                        resultItem.innerHTML = `
                            <i class="fa-solid fa-${result.type === 'course' ? 'book' : 'file'}"></i>
                            <span>${result.title}</span>
                        `;
                        resultItem.addEventListener('click', () => {
                            scrollToSection(result.id);
                            searchBar.classList.remove('active');
                            searchInput.value = '';
                            searchResults.innerHTML = '';
                        });
                        searchResults.appendChild(resultItem);
                    });
                    searchResults.style.display = 'block';
                } else {
                    searchResults.innerHTML = '<div class="search-no-results">No results found</div>';
                    searchResults.style.display = 'block';
                }
            } else {
                searchResults.style.display = 'none';
            }
        });
        
        // Close search when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container') && !e.target.closest('.search-bar')) {
                searchBar.classList.remove('active');
                searchResults.style.display = 'none';
            }
        });
    }
    
    // Smooth scroll to section
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            window.scrollTo({
                top: section.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    }
    
    // Auth functionality
    document.addEventListener('DOMContentLoaded', function() {
        const signupBtn = document.getElementById('signup-btn');
        const signupModal = document.getElementById('signup-modal');
        const loginModal = document.getElementById('login-modal');
        const closeModals = document.querySelectorAll('.close-modal');
        const signupForm = document.getElementById('signup-form');
        const loginForm = document.getElementById('login-form');
        const profileContainer = document.getElementById('profile-container');
        const logoutBtn = document.getElementById('logout-btn');
        const showLogin = document.getElementById('show-login');
        const showSignup = document.getElementById('show-signup');
        
        // Check for existing user on page load
        const user = localStorage.getItem('user');
        if (user) {
            const userData = JSON.parse(user);
            document.getElementById('profile-name').textContent = userData.name;
            profileContainer.style.display = 'flex';
            signupBtn.style.display = 'none';
        } else {
            profileContainer.style.display = 'none';
            signupBtn.style.display = 'block';
        }
        
        // Open signup modal
        signupBtn.addEventListener('click', () => {
            signupModal.classList.add('active');
        });
        
        // Open login modal from signup modal
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            signupModal.classList.remove('active');
            loginModal.classList.add('active');
        });
        
        // Open signup modal from login modal
        showSignup.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.classList.remove('active');
            signupModal.classList.add('active');
        });
        
        // Close modals
        closeModals.forEach(btn => {
            btn.addEventListener('click', () => {
                signupModal.classList.remove('active');
                loginModal.classList.remove('active');
            });
        });
        
        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === signupModal) {
                signupModal.classList.remove('active');
            }
            if (e.target === loginModal) {
                loginModal.classList.remove('active');
            }
        });
        
        // Signup form submission
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Save user data to localStorage
            const userData = { name, email, password };
            localStorage.setItem('user', JSON.stringify(userData));
            
            // Update UI
            document.getElementById('profile-name').textContent = name;
            profileContainer.style.display = 'flex';
            signupBtn.style.display = 'none';
            
            alert(`Thank you for signing up, ${name}! You are now logged in.`);
            signupModal.classList.remove('active');
            signupForm.reset();
        });
        
        // Login form submission
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            // Check if user exists in localStorage
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                const userData = JSON.parse(storedUser);
                if (userData.email === email && userData.password === password) {
                    // Update UI
                    document.getElementById('profile-name').textContent = userData.name;
                    profileContainer.style.display = 'flex';
                    signupBtn.style.display = 'none';
                    
                    alert(`Welcome back, ${userData.name}!`);
                    loginModal.classList.remove('active');
                    loginForm.reset();
                } else {
                    alert('Invalid email or password. Please try again.');
                }
            } else {
                alert('No account found with that email. Please sign up.');
                loginModal.classList.remove('active');
                signupModal.classList.add('active');
            }
        });
        
        // Logout functionality
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('user');
            profileContainer.style.display = 'none';
            signupBtn.style.display = 'block';
            alert('You have been logged out successfully.');
        });
        
        // Initialize search
        setupSearch();
        
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    });