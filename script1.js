// ==================== FIREBASE CONFIG ====================
const firebaseConfig = {
  apiKey: "AIzaSyBrD1uFQQMO8BtNoFq0J0ur80a9_XFAOuw",
  authDomain: "climatechange-4c00d.firebaseapp.com",
  databaseURL: "https://climatechange-4c00d-default-rtdb.firebaseio.com",
  projectId: "climatechange-4c00d",
  storageBucket: "climatechange-4c00d.firebasestorage.app",
  messagingSenderId: "282349927137",
  appId: "1:282349927137:web:78a2c4e4d4fac7341195a0",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// ==================== FORM SUBMISSION ====================
document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const feedback = document.getElementById('feedback').value.trim();
    const phoneNo = document.getElementById('phone_no').value;

    // Basic validation
    if (!name || !email || !feedback || !phoneNo){
        showMessage('Please fill in all fields.', 'error');
        return;
    }

    // Disable button
    const submitBtn = document.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';

    // Prepare data
    const orderData = {
        name: name,
        email: email,
        feedback: feedback,
        phone_no: phoneNo,
        timestamp: new Date().toISOString()
    };

    // Save to Firebase
    const ordersRef = database.ref('orders');
    ordersRef.push(orderData)
        .then(() => {
            console.log('✅ Firebase write successful');
            showMessage('Feedback submitted successfully!', 'success');
            document.getElementById('feedbackForm').reset();
        })
        .catch((error) => {
            console.error('❌ Error:', error);
            showMessage('Something went wrong. Please try again.', 'error');
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Submit feedback';
        });
});

// ==================== MESSAGE FUNCTION ====================
function showMessage(text, type) {
    const msgDiv = document.getElementById('message');
    msgDiv.textContent = text;
    msgDiv.className = type;

    setTimeout(() => {
        msgDiv.textContent = '';
        msgDiv.className = '';
    }, 5000);
}