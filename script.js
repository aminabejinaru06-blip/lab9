document.getElementById("contactForm").addEventListener("submit", function (e) {
    const fullname = document.getElementById("name").value.trim();
    const namePattern = /^[A-Za-z\s]+$/;

    if (fullname.length < 5) {
        alert("Full name must contain at least 5 characters.");
        e.preventDefault();
        return;
    }
    if (!namePattern.test(fullname)) {
        alert("Full name must contain only letters and spaces.");
        e.preventDefault();
        return;
    }

    const email = document.getElementById("email").value.trim();
    const emailPattern = /^[a-zA-Z0-9._%+-]+@e-uvt\.ro$/;

    if (!emailPattern.test(email)) {
        alert("Email must be valid and end with @e-uvt.ro");
        e.preventDefault();
        return;
    }

    const phone = document.getElementById("phone").value.trim();
    const phonePattern = /^\d{10}$/;
    if (phone !== "" && !phonePattern.test(phone)) {
        alert("Phone number must contain exactly 10 digits.");
        e.preventDefault();
        return;
    }

    const dobValue = document.getElementById("dob").value;
    if (!dobValue) {
        alert("Please select your date of birth.");
        e.preventDefault();
        return;
    }
    const dob = new Date(dobValue);
    const today = new Date();
    let calculatedAge = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        calculatedAge--;
    }

    if (calculatedAge < 18) {
        alert("You must be at least 18 years old based on your Date of Birth.");
        e.preventDefault();
        return;
    }

    const ageInput = document.getElementById("age").value;
    if (ageInput < 18 || ageInput > 60) {
        alert("Age must be a number between 18 and 60.");
        e.preventDefault();
        return;
    }

    const website = document.getElementById("website").value.trim();
    if (!website.startsWith("https://")) {
        alert("Website URL must be valid and start with https://");
        e.preventDefault();
        return;
    }

    const fileInput = document.getElementById("fileUpload");
    if (fileInput.files.length === 0) {
        alert("Please upload a file.");
        e.preventDefault();
        return;
    } else {
        const file = fileInput.files[0];
        const fileName = file.name.toLowerCase();
        const fileSizeMB = file.size / (1024 * 1024); 

        if (!fileName.endsWith(".pdf") && !fileName.endsWith(".docx")) {
            alert("Only .pdf or .docx files are allowed.");
            e.preventDefault();
            return;
        }
        if (fileSizeMB > 2) {
            alert("File size must not exceed 2MB.");
            e.preventDefault();
            return;
        }
    }

    const favColor = document.getElementById("favColor").value;
    if (!favColor) {
        alert("Please select a favorite color.");
        e.preventDefault();
        return;
    }

    const subject = document.getElementById("subject").value;
    const message = document.getElementById("msg").value.trim();
    const radioChecked = document.querySelector('input[name="hear"]:checked');

    if (subject === "" || message === "" || !radioChecked) {
        alert("Subject, Message, and the 'How did you hear about us' question are mandatory.");
        e.preventDefault();
        return;
    }

    const finalApproval = confirm("Everything looks good! Do you want to submit?");
    if (!finalApproval) {
        e.preventDefault();
    }
});