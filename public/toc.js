// Runs while the page is being read, so the closed list never pushes the text around.
if (innerWidth < 1000) document.querySelector('.toc details').open = false;
