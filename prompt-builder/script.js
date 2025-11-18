// Car Design Prompt Builder - Main Script

// Get all form elements
const carTypeSelect = document.getElementById('carType');
const viewAngleSelect = document.getElementById('viewAngle');
const designStyleSelect = document.getElementById('designStyle');
const environmentSelect = document.getElementById('environment');
const additionalDetailsTextarea = document.getElementById('additionalDetails');
const promptPreview = document.getElementById('promptPreview');
const copyButton = document.getElementById('copyButton');
const buttonText = document.getElementById('buttonText');

// Generate prompt based on current selections
function generatePrompt() {
    const carType = carTypeSelect.value;
    const viewAngle = viewAngleSelect.value;
    const designStyle = designStyleSelect.value;
    const environment = environmentSelect.value;
    const additionalDetails = additionalDetailsTextarea.value.trim();

    // Build the prompt following professional automotive render format
    let prompt = `A ${designStyle} ${carType} in ${viewAngle}, ${environment}.\n\n`;

    prompt += `Professional automotive photography, highly detailed, `;
    prompt += `photorealistic rendering, 8k resolution, studio quality.\n`;

    prompt += `Sharp focus, perfect reflections, premium materials, `;
    prompt += `cinematic composition, award-winning design.`;

    // Add user's additional details if provided
    if (additionalDetails) {
        prompt += `\n\nAdditional details: ${additionalDetails}`;
    }

    // Add technical keywords for better AI generation
    prompt += `\n\nKeywords: automotive design, car render, vehicle visualization, `;
    prompt += `${designStyle} style, ${carType} design, professional photography`;

    // Update the preview
    promptPreview.textContent = prompt;
}

// Copy prompt to clipboard
async function copyToClipboard() {
    const promptText = promptPreview.textContent;

    if (!promptText) {
        alert('Please generate a prompt first!');
        return;
    }

    try {
        await navigator.clipboard.writeText(promptText);

        // Visual feedback - change button appearance
        const originalText = buttonText.textContent;
        const originalClasses = copyButton.className;

        buttonText.textContent = '✓ Copied!';
        copyButton.className = originalClasses.replace('from-blue-500 to-cyan-500', 'from-green-500 to-emerald-500');

        // Reset after 2 seconds
        setTimeout(() => {
            buttonText.textContent = originalText;
            copyButton.className = originalClasses;
        }, 2000);

    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = promptText;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();

        try {
            document.execCommand('copy');
            buttonText.textContent = '✓ Copied!';
            setTimeout(() => {
                buttonText.textContent = 'Copy to Clipboard';
            }, 2000);
        } catch (err) {
            alert('Copy failed. Please copy manually.');
        }

        document.body.removeChild(textArea);
    }
}

// Add event listeners to all form elements
carTypeSelect.addEventListener('change', generatePrompt);
viewAngleSelect.addEventListener('change', generatePrompt);
designStyleSelect.addEventListener('change', generatePrompt);
environmentSelect.addEventListener('change', generatePrompt);
additionalDetailsTextarea.addEventListener('input', generatePrompt);

// Add click listener to copy button
copyButton.addEventListener('click', copyToClipboard);

// Generate initial prompt on page load
document.addEventListener('DOMContentLoaded', () => {
    generatePrompt();
});
