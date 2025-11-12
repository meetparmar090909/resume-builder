// Initialize counters
let experienceCounter = 0;
let educationCounter = 0;
let currentTemplate = 'professional';

// Check if user is logged in
if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'login.html';
}

// Load saved data on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if libraries are loaded
    console.log('html2pdf loaded:', typeof html2pdf !== 'undefined');
    console.log('html2canvas loaded:', typeof html2canvas !== 'undefined');
    // Load template from selection page
    const selectedTemplate = localStorage.getItem('selectedTemplate');
    if (selectedTemplate) {
        currentTemplate = selectedTemplate;
        changeTemplate(selectedTemplate, false);
        // Clear the selection so it doesn't always load
        localStorage.removeItem('selectedTemplate');
    }
        
    loadSavedData();
        
    // Add event listeners for personal information
    const fullNameInput = document.getElementById('fullName');
    const jobTitleInput = document.getElementById('jobTitle');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const locationInput = document.getElementById('location');
    const summaryInput = document.getElementById('summary');
    const skillsInput = document.getElementById('skills');
    
    // Removed auto-update functionality - will update only on save button click
    
    // Use event delegation for dynamically created elements
    const experienceContainer = document.getElementById('experienceContainer');
    const educationContainer = document.getElementById('educationContainer');
        
    // Button event listeners
    // Add a small delay to ensure libraries are loaded
    setTimeout(() => {
        // Clear button has been removed from the header
        console.log('Button event listeners setup complete');
    }, 500);
        
    // Add initial experience and education items
    addExperience();
    addEducation();
        
    // Initial preview update
    updatePreview();
});

// Add Experience Entry
function addExperience() {
    experienceCounter++;
    const container = document.getElementById('experienceContainer');
    const experienceItem = document.createElement('div');
    experienceItem.className = 'experience-item';
    experienceItem.id = `experience-${experienceCounter}`;
    
    experienceItem.innerHTML = `
        <div class="item-header">
            <h4>Experience ${experienceCounter}</h4>
            <button class="btn btn-remove" onclick="removeExperience(${experienceCounter})">Remove</button>
        </div>
        <input type="text" class="input-field exp-title" placeholder="Job Title" data-id="${experienceCounter}">
        <input type="text" class="input-field exp-company" placeholder="Company Name" data-id="${experienceCounter}">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <input type="text" class="input-field exp-start" placeholder="Start Date" data-id="${experienceCounter}">
            <input type="text" class="input-field exp-end" placeholder="End Date" data-id="${experienceCounter}">
        </div>
        <textarea class="input-field exp-description" placeholder="Job Description" rows="3" data-id="${experienceCounter}"></textarea>
    `;
    
    container.appendChild(experienceItem);
    
    // Event listeners are handled by event delegation on the container
    
    updatePreview();
}

// Remove Experience Entry
function removeExperience(id) {
    const element = document.getElementById(`experience-${id}`);
    if (element) {
        element.remove();
        updatePreview();
    }
}

// Add Education Entry
function addEducation() {
    educationCounter++;
    const container = document.getElementById('educationContainer');
    const educationItem = document.createElement('div');
    educationItem.className = 'education-item';
    educationItem.id = `education-${educationCounter}`;
    
    educationItem.innerHTML = `
        <div class="item-header">
            <h4>Education ${educationCounter}</h4>
            <button class="btn btn-remove" onclick="removeEducation(${educationCounter})">Remove</button>
        </div>
        <input type="text" class="input-field edu-degree" placeholder="Degree" data-id="${educationCounter}">
        <input type="text" class="input-field edu-institution" placeholder="Institution Name" data-id="${educationCounter}">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <input type="text" class="input-field edu-start" placeholder="Start Year" data-id="${educationCounter}">
            <input type="text" class="input-field edu-end" placeholder="End Year" data-id="${educationCounter}">
        </div>
    `;
    
    container.appendChild(educationItem);
    
    // Event listeners are handled by event delegation on the container
    
    updatePreview();
}

// Remove Education Entry
function removeEducation(id) {
    const element = document.getElementById(`education-${id}`);
    if (element) {
        element.remove();
        updatePreview();
    }
}

// Update Preview
function updatePreview() {
    console.log('updatePreview function called');
    try {
        // Add a small delay to ensure all inputs are processed
        setTimeout(() => {
            console.log('Updating preview...');
            // Update personal information
            const fullName = document.getElementById('fullName') ? document.getElementById('fullName').value || 'Your Name' : 'Your Name';
            const jobTitle = document.getElementById('jobTitle') ? document.getElementById('jobTitle').value || 'Job Title' : 'Job Title';
            const email = document.getElementById('email') ? document.getElementById('email').value : '';
            const phone = document.getElementById('phone') ? document.getElementById('phone').value : '';
            const location = document.getElementById('location') ? document.getElementById('location').value : '';
            const summary = document.getElementById('summary') ? document.getElementById('summary').value : '';
            
            const previewName = document.getElementById('previewName');
            const previewTitle = document.getElementById('previewTitle');
            
            if (previewName) previewName.textContent = fullName;
            if (previewTitle) previewTitle.textContent = jobTitle;
            
            // Update contact information with proper display
            const emailElement = document.getElementById('previewEmail');
            const phoneElement = document.getElementById('previewPhone');
            const locationElement = document.getElementById('previewLocation');
            
            if (emailElement) {
                if (email) {
                    emailElement.textContent = email;
                    emailElement.style.display = 'inline';
                } else {
                    emailElement.textContent = '';
                    emailElement.style.display = 'none';
                }
            }
            
            if (phoneElement) {
                if (phone) {
                    phoneElement.textContent = phone;
                    phoneElement.style.display = 'inline';
                } else {
                    phoneElement.textContent = '';
                    phoneElement.style.display = 'none';
                }
            }
            
            if (locationElement) {
                if (location) {
                    locationElement.textContent = location;
                    locationElement.style.display = 'inline';
                } else {
                    locationElement.textContent = '';
                    locationElement.style.display = 'none';
                }
            }
            
            // Update summary
            const summarySection = document.getElementById('summarySection');
            const previewSummary = document.getElementById('previewSummary');
            if (summarySection && previewSummary) {
                if (summary) {
                    previewSummary.textContent = summary;
                    summarySection.style.display = 'block';
                } else {
                    summarySection.style.display = 'none';
                }
            }
            
            // Update experience
            updateExperiencePreview();
            
            // Update education
            updateEducationPreview();
            
            // Update skills
            updateSkillsPreview();
            
            // Save data
            saveData();
            console.log('Preview updated successfully');
        }, 10);
    } catch (error) {
        console.error('Error updating preview:', error);
    }
}

// Update Experience Preview
function updateExperiencePreview() {
    try {
        const experienceContainer = document.getElementById('previewExperience');
        const experienceSection = document.getElementById('experienceSection');
        if (experienceContainer) experienceContainer.innerHTML = '';
        
        const experiences = document.querySelectorAll('.experience-item');
        let hasContent = false;
        
        experiences.forEach(exp => {
            const title = exp.querySelector('.exp-title') ? exp.querySelector('.exp-title').value : '';
            const company = exp.querySelector('.exp-company') ? exp.querySelector('.exp-company').value : '';
            const start = exp.querySelector('.exp-start') ? exp.querySelector('.exp-start').value : '';
            const end = exp.querySelector('.exp-end') ? exp.querySelector('.exp-end').value : '';
            const description = exp.querySelector('.exp-description') ? exp.querySelector('.exp-description').value : '';
            
            if (title || company || start || end || description) {
                hasContent = true;
                const expEntry = document.createElement('div');
                expEntry.className = 'experience-entry';
                
                expEntry.innerHTML = `
                    <div class="entry-header">
                        <span class="entry-title">${title || 'Job Title'}</span>
                        <span class="entry-date">${start}${start && end ? ' - ' : ''}${end}</span>
                    </div>
                    ${company ? `<div class="entry-company">${company}</div>` : ''}
                    ${description ? `<div class="entry-description">${description}</div>` : ''}
                `;
                
                if (experienceContainer) experienceContainer.appendChild(expEntry);
            }
        });
        
        if (experienceSection) experienceSection.style.display = hasContent ? 'block' : 'none';
    } catch (error) {
        console.error('Error updating experience preview:', error);
    }
}

// Update Education Preview
function updateEducationPreview() {
    try {
        const educationContainer = document.getElementById('previewEducation');
        const educationSection = document.getElementById('educationSection');
        if (educationContainer) educationContainer.innerHTML = '';
        
        const educations = document.querySelectorAll('.education-item');
        let hasContent = false;
        
        educations.forEach(edu => {
            const degree = edu.querySelector('.edu-degree') ? edu.querySelector('.edu-degree').value : '';
            const institution = edu.querySelector('.edu-institution') ? edu.querySelector('.edu-institution').value : '';
            const start = edu.querySelector('.edu-start') ? edu.querySelector('.edu-start').value : '';
            const end = edu.querySelector('.edu-end') ? edu.querySelector('.edu-end').value : '';
            
            if (degree || institution || start || end) {
                hasContent = true;
                const eduEntry = document.createElement('div');
                eduEntry.className = 'education-entry';
                
                eduEntry.innerHTML = `
                    <div class="entry-header">
                        <span class="entry-title">${degree || 'Degree'}</span>
                        <span class="entry-date">${start}${start && end ? ' - ' : ''}${end}</span>
                    </div>
                    ${institution ? `<div class="entry-institution">${institution}</div>` : ''}
                `;
                
                if (educationContainer) educationContainer.appendChild(eduEntry);
            }
        });
        
        if (educationSection) educationSection.style.display = hasContent ? 'block' : 'none';
    } catch (error) {
        console.error('Error updating education preview:', error);
    }
}

// Update Skills Preview
function updateSkillsPreview() {
    try {
        const skillsInput = document.getElementById('skills') ? document.getElementById('skills').value : '';
        const skillsContainer = document.getElementById('previewSkills');
        const skillsSection = document.getElementById('skillsSection');
        if (skillsContainer) skillsContainer.innerHTML = '';
        
        if (skillsInput.trim()) {
            const skills = skillsInput.split(',').map(skill => skill.trim()).filter(skill => skill);
            
            skills.forEach(skill => {
                const skillTag = document.createElement('span');
                skillTag.className = 'skill-tag';
                skillTag.textContent = skill;
                if (skillsContainer) skillsContainer.appendChild(skillTag);
            });
            
            if (skillsSection) skillsSection.style.display = 'block';
        } else {
            if (skillsSection) skillsSection.style.display = 'none';
        }
    } catch (error) {
        console.error('Error updating skills preview:', error);
    }
}

// Download PDF
function downloadPDF() {
    try {
        const element = document.getElementById('resumePreview');
        if (!element) {
            console.error('Resume preview element not found');
            alert('Unable to generate PDF: Preview not found');
            return;
        }
        
        console.log('Attempting to generate PDF...');
        
        // Check if html2pdf is available
        if (typeof html2pdf === 'undefined') {
            console.error('html2pdf library not loaded');
            // Fallback: Generate image and download
            downloadAsImage();
            return;
        }
        
        const opt = {
            margin: 10,
            filename: 'resume.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        
        console.log('PDF options:', opt);
        
        // Try to generate PDF
        html2pdf().set(opt).from(element).save()
            .then(() => {
                console.log('PDF generated successfully');
            })
            .catch(error => {
                console.error('Error in html2pdf promise:', error);
                // Fallback to image download
                downloadAsImage();
            });
    } catch (error) {
        console.error('Error generating PDF:', error);
        // Fallback to image download
        downloadAsImage();
    }
}

// Fallback function to download resume as image
function downloadAsImage() {
    try {
        const element = document.getElementById('resumePreview');
        if (!element) {
            console.error('Resume preview element not found');
            alert('Unable to generate image: Preview not found');
            return;
        }
        
        console.log('Attempting to generate image...');
        
        // Check if html2canvas is available
        if (typeof html2canvas === 'undefined') {
            console.error('html2canvas library not loaded');
            // Final fallback: use browser's print functionality
            alert('Image generation library not loaded. Opening print dialog instead.');
            window.print();
            return;
        }
        
        // Generate image from resume preview
        html2canvas(element, { scale: 2 }).then(canvas => {
            console.log('Image generated successfully');
            
            // Convert canvas to data URL
            const imgData = canvas.toDataURL('image/png');
            
            // Create download link
            const link = document.getElementById('directDownloadLink');
            if (link) {
                link.href = imgData;
                link.download = 'resume.png';
                link.click();
                console.log('Image download initiated');
            } else {
                // Fallback: open in new tab
                const newTab = window.open();
                newTab.document.write(`<img src="${imgData}" alt="Resume" />`);
                newTab.document.close();
                console.log('Image opened in new tab');
            }
        }).catch(error => {
            console.error('Error generating image:', error);
            alert('Error generating image. Opening print dialog instead.');
            window.print();
        });
    } catch (error) {
        console.error('Error in downloadAsImage:', error);
        alert('Error generating download. Opening print dialog instead.');
        window.print();
    }
}

// Clear All Data
function clearAll() {
    if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
        try {
            // Clear all input fields
            document.querySelectorAll('.input-field').forEach(input => {
                input.value = '';
            });
            
            // Remove all experience and education items
            const experienceContainer = document.getElementById('experienceContainer');
            const educationContainer = document.getElementById('educationContainer');
            
            if (experienceContainer) experienceContainer.innerHTML = '';
            if (educationContainer) educationContainer.innerHTML = '';
            
            // Reset counters
            experienceCounter = 0;
            educationCounter = 0;
            
            // Add initial items
            addExperience();
            addEducation();
            
            // Clear localStorage
            localStorage.removeItem('resumeData');
            
            // Update preview
            updatePreview();
        } catch (error) {
            console.error('Error clearing data:', error);
            alert('Error clearing data. Please try again.');
        }
    }
}

// Save Data to localStorage
function saveData() {
    try {
        const data = {
            personalInfo: {
                fullName: document.getElementById('fullName') ? document.getElementById('fullName').value : '',
                jobTitle: document.getElementById('jobTitle') ? document.getElementById('jobTitle').value : '',
                email: document.getElementById('email') ? document.getElementById('email').value : '',
                phone: document.getElementById('phone') ? document.getElementById('phone').value : '',
                location: document.getElementById('location') ? document.getElementById('location').value : '',
                summary: document.getElementById('summary') ? document.getElementById('summary').value : '',
                skills: document.getElementById('skills') ? document.getElementById('skills').value : ''
            },
            experiences: [],
            education: []
        };
        
        // Save experiences
        document.querySelectorAll('.experience-item').forEach(exp => {
            data.experiences.push({
                title: exp.querySelector('.exp-title') ? exp.querySelector('.exp-title').value : '',
                company: exp.querySelector('.exp-company') ? exp.querySelector('.exp-company').value : '',
                start: exp.querySelector('.exp-start') ? exp.querySelector('.exp-start').value : '',
                end: exp.querySelector('.exp-end') ? exp.querySelector('.exp-end').value : '',
                description: exp.querySelector('.exp-description') ? exp.querySelector('.exp-description').value : ''
            });
        });
        
        // Save education
        document.querySelectorAll('.education-item').forEach(edu => {
            data.education.push({
                degree: edu.querySelector('.edu-degree') ? edu.querySelector('.edu-degree').value : '',
                institution: edu.querySelector('.edu-institution') ? edu.querySelector('.edu-institution').value : '',
                start: edu.querySelector('.edu-start') ? edu.querySelector('.edu-start').value : '',
                end: edu.querySelector('.edu-end') ? edu.querySelector('.edu-end').value : ''
            });
        });
        
        // Save template preference
        data.template = currentTemplate;
        
        // Save profile image
        const profileImage = document.getElementById('profileImagePreview');
        if (profileImage && profileImage.style.display !== 'none' && profileImage.src) {
            data.profileImage = profileImage.src;
        }
        
        localStorage.setItem('resumeData', JSON.stringify(data));
    } catch (error) {
        console.error('Error saving data:', error);
    }
}

// Load Saved Data from localStorage
function loadSavedData() {
    const savedData = localStorage.getItem('resumeData');
    if (!savedData) return;
    
    try {
        const data = JSON.parse(savedData);
        
        // Load personal information
        if (data.personalInfo) {
            const fullName = document.getElementById('fullName');
            const jobTitle = document.getElementById('jobTitle');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const location = document.getElementById('location');
            const summary = document.getElementById('summary');
            const skills = document.getElementById('skills');
            
            if (fullName) fullName.value = data.personalInfo.fullName || '';
            if (jobTitle) jobTitle.value = data.personalInfo.jobTitle || '';
            if (email) email.value = data.personalInfo.email || '';
            if (phone) phone.value = data.personalInfo.phone || '';
            if (location) location.value = data.personalInfo.location || '';
            if (summary) summary.value = data.personalInfo.summary || '';
            if (skills) skills.value = data.personalInfo.skills || '';
        }
        
        // Load experiences
        if (data.experiences && data.experiences.length > 0) {
            const experienceContainer = document.getElementById('experienceContainer');
            if (experienceContainer) experienceContainer.innerHTML = '';
            experienceCounter = 0;
            
            data.experiences.forEach((exp, index) => {
                addExperience();
                const expItem = document.querySelector(`#experience-${experienceCounter}`);
                if (expItem) {
                    const expTitle = expItem.querySelector('.exp-title');
                    const expCompany = expItem.querySelector('.exp-company');
                    const expStart = expItem.querySelector('.exp-start');
                    const expEnd = expItem.querySelector('.exp-end');
                    const expDescription = expItem.querySelector('.exp-description');
                    
                    if (expTitle) expTitle.value = exp.title || '';
                    if (expCompany) expCompany.value = exp.company || '';
                    if (expStart) expStart.value = exp.start || '';
                    if (expEnd) expEnd.value = exp.end || '';
                    if (expDescription) expDescription.value = exp.description || '';
                }
            });
        }
        
        // Load education
        if (data.education && data.education.length > 0) {
            const educationContainer = document.getElementById('educationContainer');
            if (educationContainer) educationContainer.innerHTML = '';
            educationCounter = 0;
            
            data.education.forEach((edu, index) => {
                addEducation();
                const eduItem = document.querySelector(`#education-${educationCounter}`);
                if (eduItem) {
                    const eduDegree = eduItem.querySelector('.edu-degree');
                    const eduInstitution = eduItem.querySelector('.edu-institution');
                    const eduStart = eduItem.querySelector('.edu-start');
                    const eduEnd = eduItem.querySelector('.edu-end');
                    
                    if (eduDegree) eduDegree.value = edu.degree || '';
                    if (eduInstitution) eduInstitution.value = edu.institution || '';
                    if (eduStart) eduStart.value = edu.start || '';
                    if (eduEnd) eduEnd.value = edu.end || '';
                }
            });
        }
        
        // Load template preference
        if (data.template) {
            currentTemplate = data.template;
            changeTemplate(currentTemplate, false);
        }
        
        // Load profile image
        if (data.profileImage) {
            const profileImagePreview = document.getElementById('profileImagePreview');
            const previewProfileImage = document.getElementById('previewProfileImage');
            const uploadPlaceholder = document.getElementById('uploadPlaceholder');
            const removeBtn = document.getElementById('removeImageBtn');
            
            if (profileImagePreview) {
                profileImagePreview.src = data.profileImage;
                profileImagePreview.style.display = 'block';
            }
            if (previewProfileImage) {
                previewProfileImage.src = data.profileImage;
                previewProfileImage.style.display = 'block';
            }
            if (uploadPlaceholder) uploadPlaceholder.style.display = 'none';
            if (removeBtn) removeBtn.style.display = 'inline-block';
        }
        
        updatePreview();
    } catch (error) {
        console.error('Error loading saved data:', error);
    }
}

// Change Template
function changeTemplate(templateName, shouldSave = true) {
    currentTemplate = templateName;
    const preview = document.getElementById('resumePreview');
    
    // Remove all template classes
    preview.className = 'resume-preview';
    
    // Add new template class
    preview.classList.add(`template-${templateName}`);
    
    // Update active button
    document.querySelectorAll('.template-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-template="${templateName}"]`).classList.add('active');
    
    // Save preference
    if (shouldSave) {
        saveData();
    }
}

// Handle Image Upload
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const profileImagePreview = document.getElementById('profileImagePreview');
            const previewProfileImage = document.getElementById('previewProfileImage');
            const uploadPlaceholder = document.getElementById('uploadPlaceholder');
            const removeBtn = document.getElementById('removeImageBtn');
            
            // Update preview in form
            profileImagePreview.src = e.target.result;
            profileImagePreview.style.display = 'block';
            uploadPlaceholder.style.display = 'none';
            removeBtn.style.display = 'inline-block';
            
            // Update preview in resume
            previewProfileImage.src = e.target.result;
            previewProfileImage.style.display = 'block';
            
            // Save data
            saveData();
        };
        reader.readAsDataURL(file);
    }
}

// Remove Image
function removeImage() {
    const profileImagePreview = document.getElementById('profileImagePreview');
    const previewProfileImage = document.getElementById('previewProfileImage');
    const uploadPlaceholder = document.getElementById('uploadPlaceholder');
    const removeBtn = document.getElementById('removeImageBtn');
    const fileInput = document.getElementById('profileImage');
    
    // Reset form preview
    profileImagePreview.src = '';
    profileImagePreview.style.display = 'none';
    uploadPlaceholder.style.display = 'block';
    removeBtn.style.display = 'none';
    fileInput.value = '';
    
    // Reset resume preview
    previewProfileImage.src = '';
    previewProfileImage.style.display = 'none';
    
    // Save data
    saveData();
}
