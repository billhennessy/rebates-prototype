 // Registration Form Submit
const regForm = document.getElementById('registrationForm');
if (regForm) {
    regForm.addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('regStatus').textContent = 'Registered! Now head to submission.';
        // Simulate save to localStorage for profile prefill
        localStorage.setItem('dealerProfile', JSON.stringify({
            name: document.getElementById('dealerName').value,
            email: document.getElementById('dealerEmail').value,
            address: document.getElementById('dealerAddress').value
        }));
    });
}

// Prefill Form from Profile (for members/non-members)
function prefillProfile() {
    const profile = JSON.parse(localStorage.getItem('dealerProfile'));
    if (profile) {
        document.getElementById('dealerName').value = profile.name;
        document.getElementById('dealerEmail').value = profile.email;
        document.getElementById('dealerAddress').value = profile.address;
    }
}

// Simulate AI Scan
function simulateAIScan() {
    const fileInput = document.getElementById('invoiceUpload');
    if (fileInput.files.length === 0) {
        alert('Upload a file first, genius.');
        return;
    }
    // Fake delay for "processing"
    document.getElementById('scanStatus').textContent = 'Processing... (10-15 seconds)';
    setTimeout(() => {
        // Prefill with sample data (tune based on "rules")
        document.getElementById('dealerName').value = 'Joe\'s Pools';
        document.getElementById('dealerEmail').value = 'joe@joespools.com';
        document.getElementById('dealerAddress').value = '123 Main St., Ogden, UT 80298';
        document.getElementById('distributor').value = 'Sample Distro';
        document.getElementById('invoiceNumber').value = 'INV12345';
        document.getElementById('purchaseDate').value = '2025-08-27';
        document.getElementById('purchaseAmount').value = 500;
        document.getElementById('productAmount').value = 10;
        document.getElementById('scanStatus').textContent = 'Scan complete! Fields prefills done. Verify and add serials.';
    }, 3000); // Shorter for demo
}

// Add Serial Entry
let serialCount = 0;
const maxSerials = 10; // From max rule
function addSerialEntry() {
    if (serialCount >= maxSerials) {
        alert('Max 10 serials per rebate, per rules. No more!');
        return;
    }
    const container = document.getElementById('serialEntries');
    const entry = document.createElement('div');
    entry.innerHTML = `
        <label>Serial Number:</label>
        <input type="text" name="serial" required>
        <label>Model Number:</label>
        <input type="text" name="model" required>
    `;
    container.appendChild(entry);
    serialCount++;
}

// Rebate Form Submit
const rebateForm = document.getElementById('rebateForm');
if (rebateForm) {
    prefillProfile(); // Run on load
    addSerialEntry(); // Start with one
    rebateForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Check for required fields and duplicates
        const serials = Array.from(document.querySelectorAll('input[name="serial"]')).map(input => input.value);
        const uniqueSerials = new Set(serials);
        if (uniqueSerials.size !== serials.length) {
            alert('Duplicate serial numbers! Fix it.');
            return;
        }
        if (serials.length > maxSerials) {
            alert('Over max limit. Trim it down.');
            return;
        }
        // Validate date in promo period (fake check)
        const purchaseDate = new Date(document.getElementById('purchaseDate').value);
        const today = new Date();
        if (purchaseDate > today) {
            alert('Purchase date in the future? Nice try.');
            return;
        }
        // Simulate submit
        const statusTable = document.getElementById('statusTable').querySelector('tbody');
        const newRow = document.createElement('tr');
        newRow.innerHTML = `<td>00${statusTable.rows.length + 1}</td><td>Accepted</td><td>Rebate processed. Check email.</td>`;
        statusTable.appendChild(newRow);
        alert('Claim submitted! Status updated.');
    });
}

// Admin Actions
function approveClaim(id) {
    const row = document.querySelector(`tr[data-id="${id}"]`);
    row.querySelector('td:nth-child(6)').textContent = 'Approved';
    alert('Claim approved. Fulfillment file updated.');
}

function rejectClaim(id) {
    const notes = prompt('Enter reject notes:');
    if (notes) {
        const row = document.querySelector(`tr[data-id="${id}"]`);
        row.querySelector('td:nth-child(6)').textContent = 'Rejected';
        alert(`Rejected with notes: ${notes}`);
    }
}