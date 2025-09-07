document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");
  const slides = document.querySelectorAll(".slide");

  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.getAttribute("href").substring(1);

      slides.forEach(slide => {
        slide.classList.remove("active");
      });

      document.getElementById(target).classList.add("active");
    });
  });
});
