// The Unsubscribe link in an email lands here. The link itself is the proof of who they are.
(function () {
    var API = "https://xykiguryflrumebgwzef.supabase.co/functions/v1/unsubscribe";
    var query = location.search.slice(1);
    var title = document.getElementById("title"), text = document.getElementById("text"), undo = document.getElementById("undo");

    function show(heading, body, canUndo) {
        title.textContent = heading;
        text.textContent = body;
        undo.hidden = !canUndo;
    }

    function save(turnOn) {
        undo.disabled = true;
        fetch(API + "?" + query + (turnOn ? "&undo=1" : ""), { method: "POST" })
            .then(function (answer) {
                if (answer.ok && turnOn) show("They're back on", "We'll write to you before the next big portal.", false);
                else if (answer.ok) show("Done. No more portal reminders", "Your account stays exactly the same. You'll still get emails about your account and your plan.", true);
                else if (answer.status === 400) show("This link isn't complete", "Please open it from the email again, or write to support@blesssoul.com and we'll do it for you.", false);
                else throw new Error(answer.status);
            })
            .catch(function () {
                show("That didn't work", "Please check your internet and reload this page, or write to support@blesssoul.com and we'll do it for you.", false);
            })
            .finally(function () { undo.disabled = false; });
    }

    undo.addEventListener("click", function () { save(true); });
    save(false);
})();
