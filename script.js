function startEscapeRoom() {
    const name = document.getElementById('studentName').value;
    if (name) {
        alert('Welcome ' + name + '! Let's begin the escape room.');
        // Redirect to first room or load questions
    } else {
        alert('Please enter your name to start.');
    }
}
