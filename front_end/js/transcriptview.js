// Once you are ready to connect with back end. You need to create
// an API request that returns the title of the Transcript and the
// pdf of the Transcript itself.

const transcriptTitle = 'Trusting Transcript #1'

const title = document.getElementById("transcriptTitle");
title.innerHTML = transcriptTitle;

const pdfDisplay = document.getElementById("pdfDisplay");
pdfDisplay.setAttribute("src", "../examples/transcript-example.pdf");

