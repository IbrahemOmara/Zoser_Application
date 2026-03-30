const progress = document.getElementById("progress");
const circles = document.querySelectorAll(".circle");
const steps = document.querySelectorAll(".step");

let currentStep = 0;

function updateForm() {
  steps.forEach((step, index) => {
    step.classList.toggle("active", index === currentStep);
  });

  circles.forEach((circle, index) => {
    if (index <= currentStep) {
      circle.classList.add("active");
    } else {
      circle.classList.remove("active");
    }
  });

  const progressPercent =
    (currentStep / (circles.length - 1)) * 100;
  progress.style.width = progressPercent + "%";
}

document.querySelectorAll(".next").forEach(btn => {
  btn.addEventListener("click", () => {
    if (currentStep < steps.length - 1) {
      currentStep++;
      updateForm();
    }
  });
});

document.querySelectorAll(".prev").forEach(btn => {
  btn.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      updateForm();
    }
  });
});

updateForm();