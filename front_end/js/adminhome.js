var transcripts = [
  {
    title: "Trusting Transcript #1",
    id: 1,
  },
  {
    title: "Trusting Transcript #2",
    id: 2,
  },
  {
    title: "Trusting Transcript #3",
    id: 3,
  },
  {
    title: "Trusting Transcript #4",
    id: 4,
  },
  {
    title: "Trusting Transcript #5",
    id: 5,
  },
  {
    title: "Trusting Transcript #6",
    id: 6,
  },
  {
    title: "Trusting Transcript #7",
    id: 7,
  },
  {
    title: "Trusting Transcript #8",
    id: 8,
  },
  {
    title: "Trusting Transcript #9",
    id: 9,
  },
  {
    title: "Trusting Transcript #10",
    id: 10,
  },
  {
    title: "Trusting Transcript #10",
    id: 10,
  },
  {
    title: "Trusting Transcript #11",
    id: 11,
  },
  {
    title: "Trusting Transcript #12",
    id: 12,
  },
  {
    title: "Trusting Transcript #13",
    id: 13,
  },
];

var container = document.getElementById("scriptHolder");

for (transcript of transcripts) {
      var item = document.createElement("DIV");
      item.innerHTML = transcript.title;
      item.style = "display: grid; grid-template-columns: 90% 5% 5%; font-size: 1.4em;";


      var email = document.createElement("img");
      email.setAttribute("src", "../images/icons/mail.png");
      email.setAttribute("height", "25");
      email.setAttribute("width", "25");
      email.setAttribute("alt", "Send Transcript");
      email.style = "cursor: pointer";
      var emailFunc = `emailTranscript(${transcript.id})`
      email.setAttribute("onclick", emailFunc)

      item.appendChild(email);

      container.appendChild(item);
}
