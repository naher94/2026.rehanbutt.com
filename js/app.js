// For flip clock footer
const footer = document.querySelector('footer');
const flipCardWidth = document.querySelector('.static-number').getBoundingClientRect().width;
footer.style.setProperty('--flip-card-width', `${flipCardWidth}px`);


///////////////////////////////////////////// Start of Copy to Clipboard
function copyToClipboard(link,clickedItem) {
	if (navigator && navigator.clipboard && navigator.clipboard.writeText){
		var copyBadge = document.createElement("span");
		copyBadge.classList.add("copied");
		copyBadge.setAttribute("id", "copy-confirmation");
		copyBadge.innerText = "Copied!";
		clickedItem.appendChild(copyBadge);

    copyBadge.style.visibility = 'visible';
    navigator.clipboard.writeText(link);  
    setTimeout(function(){copyBadge.style.visibility = 'hidden';}, 1500);
		setTimeout(function(){copyBadge.remove();}, 1600);
    return;
	}
  return Promise.reject('The Clipboard API is not available.');
}
///////////////////////////////////////////// End of Copy to Clipboard
