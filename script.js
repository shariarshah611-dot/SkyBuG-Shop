document.addEventListener("DOMContentLoaded", function () {
  
  // ১. লোডার শেষ হলে হোমে নিয়ে যাবে
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
    showPage('home');
  }, 2000);

  // ২. পেজ পরিবর্তনের ফাংশন
  window.showPage = function(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
  };

  // ৩. প্রোডাক্ট থেকে অর্ডার পেজে ডেটা পাঠানো
  window.goToOrder = function(name, price) {
    showPage('order-page');
    document.getElementById("orderProd").value = "Product: " + name;
    document.getElementById("orderPrice").value = "Price: " + price + "৳";
  };

  // ৪. হোয়াটসঅ্যাপে মেসেজ পাঠানো
  window.submitOrder = function(event) {
    event.preventDefault();
    
    let name = document.getElementById("custName").value;
    let phone = document.getElementById("custPhone").value;
    let product = document.getElementById("orderProd").value;
    let price = document.getElementById("orderPrice").value;

    let msg = `*New Order - Shihab Electronics*%0A` +
              `--------------------------%0A` +
              `*Name:* ${name}%0A` +
              `*Phone:* ${phone}%0A` +
              `*${product}*%0A` +
              `*${price}*%0A` +
              `--------------------------`;
              
    let waUrl = `https://wa.me/8801302133194?text=${msg}`;
    
    window.open(waUrl, "_blank");
  };
});