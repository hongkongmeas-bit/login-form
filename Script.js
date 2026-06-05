


const screens = {
  login:  document.getElementById('login-screen'),
  forgot: document.getElementById('forgot-screen'),
  otp:    document.getElementById('otp-screen'),
};
 
const loginEmailInput   = document.getElementById('login-email');
const loginPwInput      = document.getElementById('login-pw');
const loginBtn          = document.getElementById('login-btn');
const toForgotBtn       = document.getElementById('to-forgot');
 
const forgotEmailInput  = document.getElementById('forgot-email');
const sendOtpBtn        = document.getElementById('send-otp-btn');
const forgotBackBtn     = document.getElementById('forgot-back');
 
const otpBoxes          = document.querySelectorAll('.otp-box');
const verifyBtn         = document.getElementById('verify-btn');
const otpBackBtn        = document.getElementById('otp-back');
const otpEmailDisplay   = document.getElementById('otp-email-display');
const timerEl           = document.getElementById('timer');
 
const toast             = document.getElementById('toast');
const togglePwBtn       = document.querySelector('.toggle-pw');
 
//  Screen  

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
 
  if (name === 'otp') startTimer();
}
 
// Toast 
let toastTimeout;
 
function showToast(message) {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2800);
}
 
// Password 
 
togglePwBtn.addEventListener('click', () => {
  const isPassword = loginPwInput.type === 'password';
  loginPwInput.type = isPassword ? 'text' : 'password';
 
  // Swap icon: open eye ↔ crossed eye

  togglePwBtn.innerHTML = isPassword
    ? `<svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
        <line x1="1" y1="1" x2="23" y2="23"/>
      </svg>`
    : `<svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>`;
});
 
// Login 
 
loginBtn.addEventListener('click', handleLogin);
 
loginPwInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') handleLogin();
});
 
function handleLogin() {
  const email = loginEmailInput.value.trim();
  const pw    = loginPwInput.value.trim();
 
  if (!email) { showToast('Please enter your Employee ID or Email.'); return; }
  if (!pw)    { showToast('Please enter your password.'); return; }
 
  // Demo – replace with real auth
  showToast('Signing in… (demo)');
}
 
toForgotBtn.addEventListener('click', () => showScreen('forgot'));
 
// Forgot Password
 
sendOtpBtn.addEventListener('click', handleSendOTP);
 
forgotEmailInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSendOTP();
});
 
function handleSendOTP() {
  const email = forgotEmailInput.value.trim();
 
  if (!email)               { showToast('Please enter your email address.'); return; }
  if (!isValidEmail(email)) { showToast('Please enter a valid email address.'); return; }
 
  otpEmailDisplay.textContent = email;
  showToast('OTP sent to ' + email);
  showScreen('otp');
}
 
forgotBackBtn.addEventListener('click', () => showScreen('login'));
 
// OTP Input 
 
otpBoxes.forEach((box, index) => {
  // Auto-advance on input
  box.addEventListener('input', () => {
    // Allow only digits
    box.value = box.value.replace(/\D/g, '');
 
    if (box.value.length === 1 && index < otpBoxes.length - 1) {
      otpBoxes[index + 1].focus();
    }
  });
 
  // Backspace to go back
  box.addEventListener('keydown', e => {
    if (e.key === 'Backspace' && !box.value && index > 0) {
      otpBoxes[index - 1].focus();
    }
  });
 
  // Handle paste across all boxes
  box.addEventListener('paste', e => {
    e.preventDefault();
    const pasted = (e.clipboardData || window.clipboardData)
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 6);
 
    pasted.split('').forEach((char, i) => {
      if (otpBoxes[index + i]) otpBoxes[index + i].value = char;
    });
 
    const nextEmpty = index + pasted.length;
    if (otpBoxes[nextEmpty]) otpBoxes[nextEmpty].focus();
  });
});
 
// Verify OTP 
 
verifyBtn.addEventListener('click', handleVerify);
 
function handleVerify() {
  const code = [...otpBoxes].map(b => b.value).join('');
 
  if (code.length < 6) { showToast('Please enter the full 6-digit code.'); return; }
 
  // Demo – replace with real verification
  showToast('✓ Identity verified! (demo)');
}
 
otpBackBtn.addEventListener('click', () => showScreen('forgot'));
 
// Countdown Timer 
let timerInterval = null;
 
function startTimer() {
  clearInterval(timerInterval);
  timerEl.style.cursor = 'default';
  timerEl.onclick = null;
 
  // Clear OTP boxes when starting fresh
  otpBoxes.forEach(b => (b.value = ''));
  if (otpBoxes[0]) otpBoxes[0].focus();
 
  let seconds = 90;
 
  function tick() {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    timerEl.textContent = `${m}:${s}`;
 
    if (seconds === 0) {
      clearInterval(timerInterval);
      timerEl.textContent = 'Resend';
      timerEl.style.cursor = 'pointer';
      timerEl.onclick = () => {
        showToast('New OTP sent.');
        startTimer();
      };
      return;
    }
    seconds--;
  }
 
  tick();
  timerInterval = setInterval(tick, 1000);
}
 
// Utility 
 
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}