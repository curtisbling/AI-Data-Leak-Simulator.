console.log("Content script loaded");

document.addEventListener("input", function(event) {

    const value = event.target.value;

    if (!value) return;

    console.log("User typed:", value);

    if (value && value.length > 5) {

        console.log("Sending message to background");

        chrome.runtime.sendMessage({
            type: "CHECK_DATA",
            content: value,
            url: window.location.hostname
        });

    }

});