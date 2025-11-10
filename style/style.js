// opening loading
  window.addEventListener("load", () => {
    const loadingScreen = document.getElementById("loading-screen");
    const mainContent = document.getElementById("main-content");
    setTimeout(() => {
      loadingScreen.classList.add("hide");
      // mainContent.classList.add("show");
    }, 2500); 
  });
  
// Notif Pop-up Link Navbar Belum aktif
  document.querySelectorAll(".belum-jadi").forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault(); // cegah pindah halaman
      alert("⚠️ Sorry Bro, Menu ini belum aktif!");
    });
  });
// Notif Pop-up Sosmed Footer
  document.querySelectorAll("#belum-selesai").forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault(); // cegah pindah halaman
      alert("⚠️ Hanya Orang Tertentu Yang Bisa Mengakses!");
    });
  });


// responsive card 
  function setCardLayout() {
    const container = document.querySelector(".card-container");
    let columns;
    if (window.innerWidth < 600) {
      columns = 1; // HP
    } else if (window.innerWidth < 992) {
      columns = 2; // Tablet
    } else {
      columns = 4; // Laptop / Desktop
    }
    container.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
  }
  window.addEventListener("load", setCardLayout);
  window.addEventListener("resize", setCardLayout);


// Menu Toogle  
  const toggle = document.getElementById("menu-toggle");
  const menu = document.querySelector(".menu-list");
  toggle.addEventListener("click", () => {
    menu.classList.toggle("show");
  });
  window.addEventListener("scroll", function() {
  const navbar = document.getElementById("navbar");
  const jumbotron = document.querySelector(".jumbotron");
  const jumbotronBottom = jumbotron.offsetTop + jumbotron.offsetHeight;
  if (window.scrollY >= jumbotronBottom) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }
  });