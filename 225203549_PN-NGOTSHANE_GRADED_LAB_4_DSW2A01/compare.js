
const compareBtn = document.getElementById("compare-btn");
const clearBtn = document.getElementById("clear-btn");
const expectedArea = document.getElementById("expected");
const actualArea = document.getElementById("actual");
const resultArea = document.getElementById("result");


// When the compare button is clicked the following happens
compareBtn.addEventListener("click", function () {
  resultArea.innerHTML = ""; 

  // Get text from both areas
  const expectedText = expectedArea.value.trim();
  const actualText = actualArea.value.trim();

  // This checks if empty
  if (expectedText === "" || actualText === "") {

    alert("Please enter text in both areas!");
    return; // stop 

  }

  // This splits text into lines
  const expectedLines = expectedText.split("\n");
  const actualLines = actualText.split("\n");

  // This createa ordered list to show results
  const ol = document.createElement("ol");
  let differencesFound = false;

  // This compares each line
  for (let i = 0; i < Math.min(expectedLines.length, actualLines.length); i++) {

    if (expectedLines[i] !== actualLines[i]) {

      const li = document.createElement("li");
      li.textContent = `Line ${i + 1}: < ${expectedLines[i]} | > ${actualLines[i]}`;
      ol.appendChild(li);
      differencesFound = true;

    }
  }

  // This checks if lengths differ
  if (expectedLines.length !== actualLines.length) {

    const li = document.createElement("li");
    li.textContent = `Lengths differ: < ${expectedLines.length}, > ${actualLines.length}`;
    ol.appendChild(li);
    differencesFound = true;

  }

  // This shows messages depending on differences
  if (differencesFound) {

    ol.className = "change"; // red background
    const msg = document.createElement("li");
    msg.textContent = "Texts are different";
    ol.insertBefore(msg, ol.firstChild);

  } else {

    ol.className = "nochange"; // green background
    const li = document.createElement("li");
    li.textContent = "No differences found";
    ol.appendChild(li);

  }

  // This shows results on page
  resultArea.appendChild(ol);
});

// When Clear button is clicked
clearBtn.addEventListener("click", function () {

  expectedArea.value = ""; // clear text
  actualArea.value = "";
  resultArea.innerHTML = ""; // clear results

});
