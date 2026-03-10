const API_URL = "https://api-goldmine.aitbytes.dev";
const AUDIENCE_ID = "461cddd7-5ec0-413a-b681-0afab2c64b15"; // General audience

function showSuccess(messageEl) {
    messageEl.classList.remove('hidden');
    messageEl.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        <span>You're on the list! We'll notify you when we launch.</span>
    `;
}

function showError(messageEl, error) {
    messageEl.classList.remove('hidden');
    messageEl.innerText = error.error || error.message || "Something went wrong. Please try again.";
}

function clearMessages() {
    const successMessages = document.querySelectorAll('.success-message');
    const errorMessages = document.querySelectorAll('.error-message');
    
    successMessages.forEach(el => el.classList.add('hidden'));
    errorMessages.forEach(el => el.classList.add('hidden'));
}

async function joinWaitlist() {
    const emailInput = document.getElementById('email');
    const errorMessage = document.getElementById('error-message');
    const successMessage = document.getElementById('success-message');
    const button = document.querySelector('.waitlist-form button');
    
    const email = emailInput.value.trim();
    
    if (!email || !email.includes('@')) {
        showError(errorMessage, { error: "Please enter a valid email address." });
        return;
    }
    
    clearMessages();
    button.disabled = true;
    button.textContent = "Joining...";
    
    try {
        const response = await fetch(`${API_URL}/api/join-waitlist`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                audienceId: AUDIENCE_ID
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showSuccess(successMessage);
            emailInput.value = '';
        } else {
            showError(errorMessage, data);
        }
    } catch (error) {
        showError(errorMessage, { error: "Network error. Please try again." });
    } finally {
        button.disabled = false;
        button.textContent = "Join the Waitlist";
    }
}

async function joinWaitlistBottom() {
    const emailInput = document.getElementById('email-bottom');
    const errorMessage = document.getElementById('error-message-bottom');
    const successMessage = document.getElementById('success-message-bottom');
    const button = document.querySelector('#email-bottom + button');
    
    const email = emailInput.value.trim();
    
    if (!email || !email.includes('@')) {
        showError(errorMessage, { error: "Please enter a valid email address." });
        return;
    }
    
    clearMessages();
    button.disabled = true;
    button.textContent = "Joining...";
    
    try {
        const response = await fetch(`${API_URL}/api/join-waitlist`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                audienceId: AUDIENCE_ID
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showSuccess(successMessage);
            emailInput.value = '';
        } else {
            showError(errorMessage, data);
        }
    } catch (error) {
        showError(errorMessage, { error: "Network error. Please try again." });
    } finally {
        button.disabled = false;
        button.textContent = "Get Early Access";
    }
}

// Allow form submission with Enter key
document.getElementById('email').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        joinWaitlist();
    }
});

document.getElementById('email-bottom').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        joinWaitlistBottom();
    }
});