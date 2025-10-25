const orderForm = document.getElementById('orderForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const addressInput = document.getElementById('address');
const productSelect = document.getElementById('product');
const quantityInput = document.getElementById('quantity');
const totalDisplay = document.getElementById('total');
const successDiv = document.getElementById('success');
const resetBtn = document.getElementById('reset');

let totalPrice = 0;

const prices = {
    laptop: 1200,
    phone: 800,
    tablet: 600,
    watch: 300
};

const servicePrices = {
    warranty: 100,
    insurance: 50,
    express: 30
};

function calculateTotal() {
    let price = 0;
    
    if (productSelect.value) {
        price = prices[productSelect.value] * parseInt(quantityInput.value);
    }
    
    const services = document.querySelectorAll('input[name="service"]:checked');
    for (let i = 0; i < services.length; i++) {
        price += servicePrices[services[i].value];
    }
    
    totalPrice = price;
    totalDisplay.innerText = 'Total: $' + totalPrice;
}

productSelect.addEventListener('change', function() {
    calculateTotal();
});

quantityInput.addEventListener('input', function() {
    if (this.value < 1) {
        this.value = 1;
    }
    calculateTotal();
});

const checkboxes = document.querySelectorAll('input[name="service"]');
for (let i = 0; i < checkboxes.length; i++) {
    checkboxes[i].addEventListener('change', function() {
        calculateTotal();
    });
}

orderForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let errors = document.querySelectorAll('.error');
    for (let i = 0; i < errors.length; i++) {
        errors[i].innerText = '';
    }
    
    let valid = true;
    
    if (nameInput.value.trim() === '') {
        document.getElementById('nameError').innerText = 'Name is required';
        valid = false;
    }
    
    if (emailInput.value.trim() === '') {
        document.getElementById('emailError').innerText = 'Email is required';
        valid = false;
    } else if (!emailInput.value.includes('@')) {
        document.getElementById('emailError').innerText = 'Invalid email';
        valid = false;
    }
    
    if (phoneInput.value.trim() === '') {
        document.getElementById('phoneError').innerText = 'Phone is required';
        valid = false;
    }
    
    if (addressInput.value.trim() === '') {
        document.getElementById('addressError').innerText = 'Address is required';
        valid = false;
    }
    
    if (productSelect.value === '') {
        document.getElementById('productError').innerText = 'Please select a product';
        valid = false;
    }
    
    if (quantityInput.value < 1) {
        document.getElementById('quantityError').innerText = 'Quantity must be at least 1';
        valid = false;
    }
    
    const payment = document.querySelector('input[name="payment"]:checked');
    if (!payment) {
        document.getElementById('paymentError').innerText = 'Please select payment method';
        valid = false;
    }
    
    if (valid) {
        successDiv.innerHTML = 'Order Submitted Successfully!<br>Total Amount: $' + totalPrice;
        orderForm.reset();
        totalPrice = 0;
        totalDisplay.innerText = 'Total: $0';
    }
});

resetBtn.addEventListener('click', function() {
    orderForm.reset();
    totalPrice = 0;
    totalDisplay.innerText = 'Total: $0';
    successDiv.innerHTML = '';
    let errors = document.querySelectorAll('.error');
    for (let i = 0; i < errors.length; i++) {
        errors[i].innerText = '';
    }
});