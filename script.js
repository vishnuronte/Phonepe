// Function definitions on global scope to be called by onclick handlers correctly
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = "toast show";
    setTimeout(function(){ toast.className = toast.className.replace("show", ""); }, 3000);
}

function openModal(modalId) {
    document.getElementById(modalId).style.display = "flex";
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none";
}

function scrollToFeatures() {
    const features = document.getElementById("featuresArea");
    features.scrollIntoView({ behavior: 'smooth' });
}

function handleFormSubmit(event, modalId) {
    event.preventDefault(); // Prevent page reload
    closeModal(modalId);
    showToast("Form submitted successfully! We will contact you soon.");
    event.target.reset(); // Clear form
}

// Close modal if user clicks outside of modal content
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }
}
