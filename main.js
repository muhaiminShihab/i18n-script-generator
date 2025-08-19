// Global variables
let currentJsonData = { ja: {}, en: {} };

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    updateCharCounts();
});

// Setup event listeners
function setupEventListeners() {
    const jpTextarea = document.getElementById('jp');
    const enTextarea = document.getElementById('en');
    
    jpTextarea.addEventListener('input', updateCharCounts);
    enTextarea.addEventListener('input', updateCharCounts);
    
    // Auto-generate on Enter key
    jpTextarea.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'Enter') {
            generateI18n();
        }
    });
    
    enTextarea.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'Enter') {
            generateI18n();
        }
    });
}

// Update character counts
function updateCharCounts() {
    const jpText = document.getElementById('jp').value;
    const enText = document.getElementById('en').value;
    
    document.getElementById('jp-count').textContent = `${jpText.length} characters`;
    document.getElementById('en-count').textContent = `${enText.length} characters`;
}

// Generate clean key from text
function generateKey(text, index) {
    if (!text || text.trim() === '') return null;
    
    // Remove special characters and convert to lowercase
    let key = text
        .trim()
        .toLowerCase()
        .replace(/[^\w\s]/g, '') // Remove special characters except spaces
        .replace(/\s+/g, '_') // Replace spaces with underscores
        .replace(/_+/g, '_') // Replace multiple underscores with single
        .replace(/^_|_$/g, ''); // Remove leading/trailing underscores
    
    // If key is empty after cleaning, use index
    if (!key) {
        key = `translation_${index + 1}`;
    }
    
    // Ensure key is not too long
    if (key.length > 50) {
        key = key.substring(0, 50);
    }
    
    return `i18n_${key}`;
}

// Validate input
function validateInput() {
    const jpText = document.getElementById('jp').value.trim();
    const enText = document.getElementById('en').value.trim();
    
    if (!jpText && !enText) {
        showError('Please enter text in at least one language.');
        return false;
    }
    
    const jpLines = jpText.split('\n').filter(line => line.trim() !== '');
    const enLines = enText.split('\n').filter(line => line.trim() !== '');
    
    if (jpLines.length !== enLines.length) {
        showError(`Mismatch in line counts: Japanese has ${jpLines.length} lines, English has ${enLines.length} lines.`);
        return false;
    }
    
    return true;
}

// Show error message
function showError(message) {
    const errorContainer = document.getElementById('error-container');
    errorContainer.innerHTML = `<div class="error">❌ ${message}</div>`;
    errorContainer.style.display = 'block';
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        errorContainer.style.display = 'none';
    }, 5000);
}

// Show success message
function showSuccess(message) {
    const successContainer = document.getElementById('success-container');
    successContainer.innerHTML = `<div class="success">✅ ${message}</div>`;
    successContainer.style.display = 'block';
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        successContainer.style.display = 'none';
    }, 3000);
}

// Main generation function
async function generateI18n() {
    // Clear previous messages
    document.getElementById('error-container').style.display = 'none';
    document.getElementById('success-container').style.display = 'none';
    
    // Validate input
    if (!validateInput()) {
        return;
    }
    
    // Show loading
    const loading = document.getElementById('loading');
    loading.style.display = 'block';
    
    try {
        // Simulate processing time for better UX
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const jpText = document.getElementById('jp').value.trim();
        const enText = document.getElementById('en').value.trim();
        
        const jpLines = jpText.split('\n').filter(line => line.trim() !== '');
        const enLines = enText.split('\n').filter(line => line.trim() !== '');
        
        // Generate keys from English text
        const keys = [];
        for (let i = 0; i < enLines.length; i++) {
            const key = generateKey(enLines[i], i);
            if (key) {
                keys.push(key);
            }
        }
        
        // Create JSON objects
        const finalJsonJA = {};
        const finalJsonEN = {};
        
        for (let i = 0; i < keys.length; i++) {
            if (jpLines[i] && jpLines[i].trim() !== '') {
                finalJsonJA[keys[i]] = jpLines[i].trim();
            }
            if (enLines[i] && enLines[i].trim() !== '') {
                finalJsonEN[keys[i]] = enLines[i].trim();
            }
        }
        
        // Store current data globally
        currentJsonData = { ja: finalJsonJA, en: finalJsonEN };
        
        // Update UI
        updateStats(finalJsonJA, jpLines, enLines);
        updatePreview(keys, jpLines, enLines);
        updateOutput(finalJsonJA, finalJsonEN);
        
        showSuccess(`Successfully generated ${Object.keys(finalJsonJA).length} translations!`);
        
    } catch (error) {
        showError(`An error occurred: ${error.message}`);
    } finally {
        loading.style.display = 'none';
    }
}

// Update statistics
function updateStats(finalJsonJA, jpLines, enLines) {
    const stats = document.getElementById('stats');
    stats.style.display = 'flex';
    
    document.getElementById('total-count').textContent = Object.keys(finalJsonJA).length;
    document.getElementById('jp-count-stat').textContent = jpLines.length;
    document.getElementById('en-count-stat').textContent = enLines.length;
}

// Update preview table
function updatePreview(keys, jpLines, enLines) {
    const previewSection = document.getElementById('preview-section');
    const previewBody = document.getElementById('preview-body');
    
    previewSection.style.display = 'block';
    previewBody.innerHTML = '';
    
    for (let i = 0; i < keys.length; i++) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="key-cell">${keys[i]}</td>
            <td>${jpLines[i] || ''}</td>
            <td>${enLines[i] || ''}</td>
        `;
        previewBody.appendChild(row);
    }
}

// Update output areas
function updateOutput(finalJsonJA, finalJsonEN) {
    const outputSection = document.getElementById('output-section');
    outputSection.style.display = 'grid';
    
    document.getElementById('jsonOutputJA').value = JSON.stringify(finalJsonJA, null, 2);
    document.getElementById('jsonOutputEN').value = JSON.stringify(finalJsonEN, null, 2);
}

// Copy to clipboard using modern API
async function copyToClipboard(elementId) {
    try {
        const element = document.getElementById(elementId);
        await navigator.clipboard.writeText(element.value);
        showSuccess('Copied to clipboard!');
    } catch (error) {
        // Fallback for older browsers
        const element = document.getElementById(elementId);
        element.select();
        document.execCommand('copy');
        showSuccess('Copied to clipboard!');
    }
}

// Download JSON file
function downloadJSON(language) {
    const data = currentJsonData[language];
    if (!data || Object.keys(data).length === 0) {
        showError('No data to download. Please generate translations first.');
        return;
    }
    
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `${language}_translations.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showSuccess(`${language.toUpperCase()} JSON file downloaded!`);
}

// Load sample data
function loadSampleData() {
    const sampleJP = `こんにちは
お元気ですか
ありがとうございます
さようなら
お疲れ様でした`;

    const sampleEN = `Hello
How are you?
Thank you very much
Goodbye
Thank you for your hard work`;

    document.getElementById('jp').value = sampleJP;
    document.getElementById('en').value = sampleEN;
    updateCharCounts();
    
    showSuccess('Sample data loaded! Click "Generate i18n JSON" to see the result.');
}

// Clear all data
function clearAll() {
    document.getElementById('jp').value = '';
    document.getElementById('en').value = '';
    document.getElementById('stats').style.display = 'none';
    document.getElementById('preview-section').style.display = 'none';
    document.getElementById('output-section').style.display = 'none';
    document.getElementById('error-container').style.display = 'none';
    document.getElementById('success-container').style.display = 'none';
    updateCharCounts();
    
    showSuccess('All data cleared!');
}

// Export all translations as a single file
function exportAllTranslations() {
    if (!currentJsonData.ja || Object.keys(currentJsonData.ja).length === 0) {
        showError('No data to export. Please generate translations first.');
        return;
    }
    
    const allTranslations = {
        ja: currentJsonData.ja,
        en: currentJsonData.en
    };
    
    const jsonString = JSON.stringify(allTranslations, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'all_translations.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showSuccess('All translations exported!');
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + S to generate
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        generateI18n();
    }
    
    // Ctrl/Cmd + L to load sample data
    if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
        e.preventDefault();
        loadSampleData();
    }
    
    // Ctrl/Cmd + K to clear all
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        clearAll();
    }
});

// Add keyboard shortcuts info
document.addEventListener('DOMContentLoaded', function() {
    // Add keyboard shortcuts info to the page
    const shortcutsInfo = document.createElement('div');
    shortcutsInfo.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 10px 15px;
        border-radius: 8px;
        font-size: 12px;
        z-index: 1000;
        opacity: 0.7;
        transition: opacity 0.3s;
    `;
    shortcutsInfo.innerHTML = `
        <strong>Keyboard Shortcuts:</strong><br>
        Ctrl+S: Generate JSON<br>
        Ctrl+L: Load Sample<br>
        Ctrl+K: Clear All
    `;
    
    shortcutsInfo.addEventListener('mouseenter', () => {
        shortcutsInfo.style.opacity = '1';
    });
    
    shortcutsInfo.addEventListener('mouseleave', () => {
        shortcutsInfo.style.opacity = '0.7';
    });
    
    document.body.appendChild(shortcutsInfo);
});