// Load leads from LocalStorage when the page loads
document.addEventListener('DOMContentLoaded', loadLeads);

// Handle form submission to add a new lead
document.getElementById('leadForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const source = document.getElementById('source').value;

    const lead = {
        id: Date.now(),
        name: name,
        email: email,
        source: source,
        status: 'New',
        notes: ''
    };

    saveLeadToStorage(lead);
    addLeadToTable(lead);
    
    // Reset the form after saving
    document.getElementById('leadForm').reset();
});

// Save a lead object to LocalStorage
function saveLeadToStorage(lead) {
    let leads = getLeadsFromStorage();
    leads.push(lead);
    localStorage.setItem('leads', JSON.stringify(leads));
}

// Get all leads from LocalStorage
function getLeadsFromStorage() {
    let leads;
    if (localStorage.getItem('leads') === null) {
        leads = [];
    } else {
        leads = JSON.parse(localStorage.getItem('leads'));
    }
    return leads;
}

// Load and display all leads on page load
function loadLeads() {
    let leads = getLeadsFromStorage();
    leads.forEach(function(lead) {
        addLeadToTable(lead);
    });
}

// Insert a lead row into the HTML table
function addLeadToTable(lead) {
    const list = document.getElementById('leadData');
    const row = document.createElement('tr');
    row.setAttribute('data-id', lead.id);

    row.innerHTML = `
        <td>${lead.name}</td>
        <td>${lead.email}</td>
        <td>${lead.source}</td>
        <td>
            <select class="status-select" onchange="updateStatus(${lead.id}, this.value)">
                <option value="New" ${lead.status === 'New' ? 'selected' : ''}>New</option>
                <option value="Contacted" ${lead.status === 'Contacted' ? 'selected' : ''}>Contacted</option>
                <option value="Converted" ${lead.status === 'Converted' ? 'selected' : ''}>Converted</option>
            </select>
        </td>
        <td>
            <input type="text" class="note-input" value="${lead.notes}" placeholder="Add notes here..." onchange="updateNotes(${lead.id}, this.value)">
        </td>
        <td>
            <button class="delete-btn" onclick="deleteLead(${lead.id})">Delete</button>
        </td>
    `;

    list.appendChild(row);
}

// Update lead status in LocalStorage
function updateStatus(id, newStatus) {
    let leads = getLeadsFromStorage();
    leads.forEach(function(lead) {
        if (lead.id === id) {
            lead.status = newStatus;
        }
    });
    localStorage.setItem('leads', JSON.stringify(leads));
}

// Update lead notes in LocalStorage
function updateNotes(id, newNotes) {
    let leads = getLeadsFromStorage();
    leads.forEach(function(lead) {
        if (lead.id === id) {
            lead.notes = newNotes;
        }
    });
    localStorage.setItem('leads', JSON.stringify(leads));
}

// Delete a lead from the table and LocalStorage
function deleteLead(id) {
    if (confirm('Are you sure you want to delete this lead?')) {
        let leads = getLeadsFromStorage();
        leads = leads.filter(lead => lead.id !== id);
        localStorage.setItem('leads', JSON.stringify(leads));
        
        // Remove from UI
        const row = document.querySelector(`tr[data-id="${id}"]`);
        if (row) row.remove();
    }
}