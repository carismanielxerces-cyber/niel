// Scroll to projects
function scrollToProjects(){
  document.getElementById("projects").scrollIntoView({behavior:"smooth"});
}

// Open modal
function openModal(id){
  document.getElementById(id).style.display="flex";
}

// Close modal
function closeModal(id){
  const modal = document.getElementById(id);
  if(modal){
    modal.style.display="none";

    // Stop video when modal closes
    const video = modal.querySelector("video");
    if(video){
      video.pause();
      video.currentTime = 0;
    }
  }
}

// Close modal when clicking outside
window.onclick = function(event){
  const modals = document.querySelectorAll(".modal");
  modals.forEach(modal => {
    if(event.target === modal){
      closeModal(modal.id);
    }
  });
}