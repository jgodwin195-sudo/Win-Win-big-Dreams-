// --- WIN BIG DREAMS ARABIC LOGIC ---

let selectedDream = "";
let userName = "";
let userLocation = "";
let userEmail = "";

// 1. اختيار الحلم
const dreamButtons = document.querySelectorAll('.dream-btn');
const step1 = document.getElementById('step-1-welcome');
const step2 = document.getElementById('step-2-form');

dreamButtons.forEach(button => {
    button.addEventListener('click', () => {
        selectedDream = button.getAttribute('data-dream');
        step1.style.display = 'none';
        step2.style.display = 'block';
        window.scrollTo(0, 0);
    });
});

// 2. إرسال النموذج
const detailsForm = document.getElementById('details-form');
const step3 = document.getElementById('step-3-spin');

detailsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    userName = document.getElementById('name').value;
    userLocation = document.getElementById('location').value;
    userEmail = document.getElementById('email').value;
    step2.style.display = 'none';
    step3.style.display = 'block';
    window.scrollTo(0, 0);
});

// 3. محاكي السحب
const spinBtn = document.getElementById('spin-btn');
const resultMessage = document.getElementById('result-message');
const step4 = document.getElementById('step-4-reward');

spinBtn.addEventListener('click', () => {
    spinBtn.disabled = true;
    spinBtn.innerText = "جاري السحب...";
    resultMessage.innerText = "جاري البحث عن اسمك في القرعة...";

    setTimeout(() => {
        step3.style.display = 'none';
        step4.style.display = 'block';
        const prizeWonText = document.getElementById('prize-won');
        prizeWonText.innerText = "لقد ربحت: " + selectedDream + "!";
        updateWhatsAppLink();
        window.scrollTo(0, 0);
    }, 3000);
});

// 4. إنشاء رابط الواتساب
function updateWhatsAppLink() {
    const whatsappLink = document.getElementById('whatsapp-link');
    // UPDATED PHONE NUMBER HERE
    const myNumber = "+13215054515"; 
    
    const message = `مرحباً فريق Win big Dreams، لقد شاركت في مسابقة الحلم وحلمي هو (${selectedDream}).
الاسم: ${userName}
الموقع: ${userLocation}
البريد: ${userEmail}
لقد ربحت الجائزة وأريد استلامها!`;

    const encodedMessage = encodeURIComponent(message);
    whatsappLink.href = `https://wa.me/${myNumber}?text=${encodedMessage}`;
}
