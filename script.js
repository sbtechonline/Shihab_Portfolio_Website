document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Contact Form Submission to Google Forms
    const thoughtsForm = document.getElementById('thoughtsForm');
    
    if (thoughtsForm) {
        thoughtsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const message = document.getElementById('message').value;
            
            if (message) {
                const btn = thoughtsForm.querySelector('button');
                const originalText = btn.innerHTML;
                
                btn.innerHTML = 'Sending...';
                
                const formUrl = 'https://docs.google.com/forms/u/0/d/e/1FAIpQLSd4BEUIPIzeegZyjz6rEH2LAdRq8K59RP4ckfOr5qp_3Wq_oA/formResponse';
                const formData = new FormData();
                // Map the form inputs to Google Form entries
                formData.append('entry.1859367502', name);
                formData.append('entry.1508277438', message);
                
                fetch(formUrl, {
                    method: 'POST',
                    mode: 'no-cors',
                    body: formData
                }).then(() => {
                    // Change button text to show success temporarily
                    btn.innerHTML = 'Sent Successfully! <i class="fa-solid fa-check"></i>';
                    btn.style.backgroundColor = '#43e97b'; // green
                    btn.style.borderColor = '#43e97b';
                    
                    // Reset form
                    thoughtsForm.reset();
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.style.backgroundColor = ''; // revert to css default
                        btn.style.borderColor = '';
                    }, 3000);
                }).catch(err => {
                    console.error('Submission failed', err);
                    btn.innerHTML = 'Error, please try again.';
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                    }, 3000);
                });
            }
        });
    }

    // Filter Buttons (Mock functionality)
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');
            
            // In a real app we'd filter the grid items here
        });
    });
});
