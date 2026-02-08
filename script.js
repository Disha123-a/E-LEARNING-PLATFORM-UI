function markComplete(course) {
    localStorage.setItem(course, "100");
    alert("🎉 Course Completed Successfully!");
}

window.onload = function () {
    let courses = ["web", "java"];

    courses.forEach(course => {
        let value = localStorage.getItem(course);
        if (value) {
            let bar = document.getElementById(course + "Bar");
            if (bar) {
                setTimeout(() => {
                    bar.style.width = value + "%";
                }, 300);
            }
        }
    });
};
