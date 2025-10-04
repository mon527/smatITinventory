// IT Asset Inventory Management System - JavaScript v2.5
// All fixes applied: No serial in forms, Count field, Brand cards update

// IndexedDB Setup
const DB_NAME = 'AssetInventoryDB';
const DB_VERSION = 2;
const STORE_NAME = 'inventory';

let db;

// Initialize Database
function initDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            db = request.result;
            resolve(db);
        };
        
        request.onupgradeneeded = (event) => {
            db = event.target.result;
            
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                const objectStore = db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
                objectStore.createIndex('serialNumber', 'serialNumber', { unique: true });
                objectStore.createIndex('brand', 'brand', { unique: false });
                objectStore.createIndex('category', 'category', { unique: false });
                objectStore.createIndex('status', 'status', { unique: false });
                objectStore.createIndex('department', 'department', { unique: false });
            }
        };
    });
}

// Database Operations
const inventoryDB = {
    async add(item) {
        const tx = db.transaction([STORE_NAME], 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        item.dateAdded = new Date().toISOString();
        return store.add(item);
    },
    
    async getAll() {
        const tx = db.transaction([STORE_NAME], 'readonly');
        const store = tx.objectStore(STORE_NAME);
        return new Promise((resolve, reject) => {
            const request = store.getAll();
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    },
    
    async get(id) {
        const tx = db.transaction([STORE_NAME], 'readonly');
        const store = tx.objectStore(STORE_NAME);
        return new Promise((resolve, reject) => {
            const request = store.get(id);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    },
    
    async update(item) {
        const tx = db.transaction([STORE_NAME], 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        return store.put(item);
    },
    
    async delete(id) {
        const tx = db.transaction([STORE_NAME], 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        return store.delete(id);
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', async () => {
    try {
        await initDB();
        await refreshInventory();
        setupEventListeners();
        generateReports();
        generateAIInsights();
    } catch (error) {
        console.error('Error initializing app:', error);
        alert('Error initializing database. Please refresh the page.');
    }
});

// Event Listeners
function setupEventListeners() {
    document.getElementById('addItemForm').addEventListener('submit', handleAddItem);
    document.getElementById('editItemForm').addEventListener('submit', handleEditItem);
    document.getElementById('searchInput').addEventListener('input', filterInventory);
    document.getElementById('categoryFilter').addEventListener('change', filterInventory);
    document.getElementById('physicalLocationFilter').addEventListener('change', filterInventory);
    document.getElementById('statusFilter').addEventListener('change', filterInventory);
}

// Navigation
function navigateToPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(pageId).classList.add('active');
    event.target.classList.add('active');
    
    if (pageId === 'reports') {
        generateReports();
    } else if (pageId === 'ai-insights') {
        generateAIInsights();
    }
}

// Get All Items
async function getAllItems() {
    return await inventoryDB.getAll();
}

// Add Item
async function addItem(item) {
    return await inventoryDB.add(item);
}

// Update Item
async function updateItem(item) {
    return await inventoryDB.update(item);
}

// Delete Item
async function deleteItem(id) {
    return await inventoryDB.delete(id);
}

// Handle Add Item Form
async function handleAddItem(e) {
    e.preventDefault();
    
    const item = {
        name: document.getElementById('itemName').value,
        brand: document.getElementById('itemBrand').value,
        category: document.getElementById('itemCategory').value,
        serialNumber: `SN-${Date.now()}-${Math.floor(Math.random() * 10000)}`, // Auto-generate
        assignedTo: document.getElementById('itemAssigned').value,
        status: document.getElementById('itemStatus').value,
        count: parseInt(document.getElementById('itemCount').value) || 1,
        location: document.getElementById('itemLocation').value,
        notes: document.getElementById('itemNotes').value
    };
    
    try {
        await addItem(item);
        alert('Item added successfully!');
        e.target.reset();
        await refreshInventory();
        generateReports();
        generateAIInsights();
    } catch (error) {
        console.error('Error adding item:', error);
        alert('Error adding item. Please try again.');
    }
}

// Refresh Inventory Display
async function refreshInventory() {
    try {
        console.log('refreshInventory: Getting all items...');
        const items = await getAllItems();
        console.log('refreshInventory: Got', items.length, 'items');
        console.log('refreshInventory: Displaying inventory...');
        displayInventory(items);
        console.log('refreshInventory: Complete!');
    } catch (error) {
        console.error('Error refreshing inventory:', error);
    }
}

// Update Statistics
// Display Inventory
function displayInventory(items) {
    const tbody = document.getElementById('inventoryTableBody');
    
    if (items.length === 0) {
        tbody.innerHTML = `
            <tr class="no-data">
                <td colspan="8">
                    <div class="no-data-content">
                        <i class="fas fa-inbox"></i>
                        <p>No Items Found</p>
                        <small>Start by adding your first inventory item.</small>
                        <button class="add-first-btn" onclick="navigateToPage('add-item')">Add First Item</button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = items.map(item => `
        <tr>
            <td><input type="checkbox" class="item-checkbox" data-id="${item.id}" onchange="updateBulkActions()"></td>
            <td>${item.category || '-'}</td>
            <td>${item.location || '-'}</td>
            <td>${item.name || '-'}</td>
            <td>${item.brand || '-'}</td>
            <td><span class="status-badge status-${(item.status || '').toLowerCase().replace(/ /g, '-')}">${item.status || '-'}</span></td>
            <td>${item.count || 1}</td>
            <td style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${item.notes || ''}">${item.notes || '-'}</td>
            <td>
                <div class="action-menu">
                    <button class="action-menu-btn" onclick="toggleActionMenu(event, ${item.id})">
                        <i class="fas fa-ellipsis-v"></i>
                    </button>
                    <div class="action-menu-content" id="menu-${item.id}">
                        <button class="edit-btn" onclick="editItem(${item.id}); event.stopPropagation();">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="delete-btn" onclick="confirmDelete(${item.id}); event.stopPropagation();">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            </td>
        </tr>
    `).join('');
}

// Filter Inventory
async function filterInventory() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const physicalLocationFilter = document.getElementById('physicalLocationFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    
    const items = await getAllItems();
    
    const filtered = items.filter(item => {
        const matchesSearch = !searchTerm || 
            (item.name && item.name.toLowerCase().includes(searchTerm)) ||
            (item.serialNumber && item.serialNumber.toLowerCase().includes(searchTerm)) ||
            (item.category && item.category.toLowerCase().includes(searchTerm)) ||
            (item.brand && item.brand.toLowerCase().includes(searchTerm));
        
        const matchesCategory = !categoryFilter || item.category === categoryFilter;
        const matchesPhysicalLocation = !physicalLocationFilter || item.location === physicalLocationFilter;
        const matchesStatus = !statusFilter || item.status === statusFilter;
        
        return matchesSearch && matchesCategory && matchesPhysicalLocation && matchesStatus;
    });
    
    displayInventory(filtered);
}

// Clear Filters
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('physicalLocationFilter').value = '';
    document.getElementById('physicalLocationFilter').value = '';
    document.getElementById('statusFilter').value = '';
    refreshInventory();
}

// Edit Item
async function editItem(id) {
    // Close any open action menus
    document.querySelectorAll('.action-menu-content').forEach(menu => {
        menu.classList.remove('show');
    });
    
    try {
        const items = await getAllItems();
        const item = items.find(i => i.id === id);
        
        if (!item) {
            alert('Item not found');
            return;
        }
        
        // Populate form fields
        document.getElementById('editItemId').value = item.id;
        document.getElementById('editItemName').value = item.name || '';
        document.getElementById('editItemBrand').value = item.brand || '';
        document.getElementById('editItemCategory').value = item.category || '';
        document.getElementById('editItemAssigned').value = item.assignedTo || '';
        document.getElementById('editItemStatus').value = item.status || '';
        document.getElementById('editItemCount').value = item.count || 1;
        document.getElementById('editItemLocation').value = item.location || '';
        document.getElementById('editItemNotes').value = item.notes || '';
        
        // Show modal
        const modal = document.getElementById('editModal');
        modal.classList.remove('hidden');
        modal.classList.add('show');
    } catch (error) {
        console.error('Error loading item for edit:', error);
        alert('Error loading item for edit: ' + error.message);
    }
}

// Handle Edit Item Submit
async function handleEditItem(e) {
    e.preventDefault();
    
    const id = parseInt(document.getElementById('editItemId').value);
    const items = await getAllItems();
    const item = items.find(i => i.id === id);
    
    item.name = document.getElementById('editItemName').value;
    item.brand = document.getElementById('editItemBrand').value;
    item.category = document.getElementById('editItemCategory').value;
    item.assignedTo = document.getElementById('editItemAssigned').value;
    item.status = document.getElementById('editItemStatus').value;
    item.count = parseInt(document.getElementById('editItemCount').value) || 1;
    item.location = document.getElementById('editItemLocation').value;
    item.notes = document.getElementById('editItemNotes').value;
    
    try {
        await updateItem(item);
        alert('Item updated successfully!');
        closeEditModal();
        await refreshInventory();
        generateReports();
        generateAIInsights();
    } catch (error) {
        console.error('Error updating item:', error);
        alert('Error updating item.');
    }
}

// Close Edit Modal
function closeEditModal() {
    const modal = document.getElementById('editModal');
    modal.classList.remove('show');
    modal.classList.add('hidden');
}

// Confirm Delete
async function confirmDelete(id) {
    // Close any open action menus
    document.querySelectorAll('.action-menu-content').forEach(menu => {
        menu.classList.remove('show');
    });
    
    if (confirm('Are you sure you want to delete this item?')) {
        try {
            await deleteItem(id);
            alert('Item deleted successfully!');
            await refreshInventory();
            generateReports();
            generateAIInsights();
        } catch (error) {
            console.error('Error deleting item:', error);
            alert('Error deleting item.');
        }
    }
}

// Bulk Upload Variables
let bulkUploadData = [];

// Handle Bulk Upload
async function handleBulkUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    
    reader.onload = async (e) => {
        try {
            let jsonData;
            
            if (file.name.endsWith('.csv')) {
                const text = e.target.result;
                jsonData = parseCSV(text);
            } else {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                jsonData = XLSX.utils.sheet_to_json(firstSheet);
            }
            
            bulkUploadData = jsonData.map(row => ({
                name: row['Description'] || row['Name'] || row['name'] || row['description'] || '',
                brand: row['Model'] || row['Brand'] || row['brand'] || row['model'] || 'Other',
                category: row['Asset Type'] || row['Category'] || row['category'] || row['assetType'] || '',
                serialNumber: row['Serial Number'] || row['serialNumber'] || row['serial'] || `SN-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                assignedTo: row['Assigned To'] || row['assignedTo'] || row['assigned'] || '',
                status: row['Status'] || row['status'] || 'Available',
                count: parseInt(row['Count'] || row['count'] || row['quantity'] || row['Quantity'] || 1),
                location: row['Location'] || row['Physical Location'] || row['location'] || row['Department'] || row['department'] || '',
                purchaseDate: row['Purchase Date'] || row['purchaseDate'] || '',
                warrantyExpiry: row['Warranty Expiry'] || row['warrantyExpiry'] || row['warranty'] || '',
                notes: row['Notes'] || row['notes'] || ''
            }));
            
            displayBulkPreview();
        } catch (error) {
            console.error('Error reading file:', error);
            alert('Error reading file. Please ensure it\'s a valid Excel or CSV file.');
        }
    };
    
    if (file.name.endsWith('.csv')) {
        reader.readAsText(file);
    } else {
        reader.readAsArrayBuffer(file);
    }
}

// Parse CSV
function parseCSV(text) {
    const lines = text.split('\n').filter(line => line.trim());
    const headers = lines[0].split(',').map(h => h.trim());
    
    return lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim());
        const obj = {};
        headers.forEach((header, index) => {
            obj[header] = values[index] || '';
        });
        return obj;
    });
}

// Display Bulk Preview
function displayBulkPreview() {
    const previewSection = document.getElementById('previewSection');
    const previewCount = document.getElementById('previewCount');
    const tbody = document.getElementById('previewTableBody');
    
    previewCount.textContent = bulkUploadData.length;
    
    tbody.innerHTML = bulkUploadData.map((item, index) => `
        <tr>
            <td>${item.category}</td>
            <td>${item.location || item.department || '-'}</td>
            <td>${item.name}</td>
            <td>${item.brand}</td>
            <td>${item.status}</td>
            <td>${item.count}</td>
        </tr>
    `).join('');
    
    previewSection.classList.remove('hidden');
}

// Confirm Bulk Import
async function confirmBulkImport() {
    if (bulkUploadData.length === 0) {
        alert('No data to import');
        return;
    }
    
    try {
        console.log('Starting bulk import of', bulkUploadData.length, 'items');
        
        for (const item of bulkUploadData) {
            console.log('Adding item:', item.name, 'Brand:', item.brand);
            await addItem(item);
        }
        
        console.log('Refreshing inventory...');
        await refreshInventory();
        
        generateReports();
        generateAIInsights();
        navigateToPage('dashboard');
        
        cancelBulkImport();
        
        // Show success message AFTER everything is updated
        alert(`Successfully imported ${bulkUploadData.length} items!`);
    } catch (error) {
        console.error('Error importing data:', error);
        alert('Error importing some items. Please check the data format.');
    }
}

// Cancel Bulk Import
function cancelBulkImport() {
    bulkUploadData = [];
    document.getElementById('bulkFileInput').value = '';
    document.getElementById('previewSection').classList.add('hidden');
}

// Download Template
function downloadTemplate() {
    const template = `Asset Type,Location,Description,Model,Status,Count
Laptop,22nd Floor,ThinkPad X1 Carbon,Lenovo,Available,1
Desktop,23rd Floor,OptiPlex 7090,Dell,In Use,1
IT Peripherals,Makati,Wireless Mouse,Logitech,Available,5`;
    
    const blob = new Blob([template], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inventory_template.csv';
    a.click();
    URL.revokeObjectURL(url);
}

// Export Functions
async function exportToCSV() {
    const items = await getAllItems();
    
    const headers = ['ID', 'Asset Type', 'Description', 'Model', 'Status', 'Count', 'Physical Location', 'Notes'];
    
    const csvContent = [
        headers.join(','),
        ...items.map(item => [
            item.id,
            item.category || '',
            item.name || '',
            item.brand || '',
            item.status || '',
            item.count || 1,
            item.location || '',
            item.notes || ''
        ].map(val => `"${val}"`).join(','))
    ].join('\n');
    
    downloadFile(csvContent, 'inventory_export.csv', 'text/csv');
}

async function exportToExcel() {
    const items = await getAllItems();
    
    const data = items.map(item => ({
        'ID': item.id,
        'Asset Type': item.category,
        'Description': item.name,
        'Model': item.brand,
        'Status': item.status,
        'Count': item.count || 1,
        'Physical Location': item.location,
        'Notes': item.notes
    }));
    
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Inventory');
    XLSX.writeFile(wb, 'inventory_export.xlsx');
}

async function exportToJSON() {
    const items = await getAllItems();
    const jsonContent = JSON.stringify(items, null, 2);
    downloadFile(jsonContent, 'inventory_export.json', 'application/json');
}

function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type: type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

// Generate Reports
async function generateReports() {
    const items = await getAllItems();
    
    // Category Chart
    const categoryData = {};
    items.forEach(item => {
        categoryData[item.category] = (categoryData[item.category] || 0) + 1;
    });
    
    createChart('categoryChart', 'doughnut', Object.keys(categoryData), Object.values(categoryData));
    
    // Status Chart
    const statusData = {};
    items.forEach(item => {
        statusData[item.status] = (statusData[item.status] || 0) + 1;
    });
    
    createChart('statusChart', 'pie', Object.keys(statusData), Object.values(statusData));
    
    // Location Chart
    const locationData = {};
    items.forEach(item => {
        if (item.location) {
            locationData[item.location] = (locationData[item.location] || 0) + 1;
        }
    });
    
    createChart('departmentChart', 'bar', Object.keys(locationData), Object.values(locationData));
}

function createChart(canvasId, type, labels, data) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (canvas.chart) {
        canvas.chart.destroy();
    }
    
    canvas.chart = new Chart(ctx, {
        type: type,
        data: {
            labels: labels,
            datasets: [{
                label: 'Count',
                data: data,
                backgroundColor: [
                    '#DC143C', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A',
                    '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B739'
                ],
                borderColor: '#FFFFFF',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: type === 'bar' ? 'top' : 'right'
                }
            }
        }
    });
}

// Generate AI Insights
async function generateAIInsights() {
    const items = await getAllItems();
    
    // Distribution Analysis
    const totalItems = items.length;
    const categories = [...new Set(items.map(i => i.category))];
    const distributionInsight = `You have ${totalItems} total assets across ${categories.length} categories. Most common category: ${getMostCommon(items, 'category')}.`;
    document.getElementById('distributionInsight').textContent = distributionInsight;
    
    // Maintenance Alerts
    const maintenanceItems = items.filter(i => i.status === 'Maintenance').length;
    const maintenanceInsight = maintenanceItems > 0 
        ? `⚠️ ${maintenanceItems} item(s) currently in maintenance. Review and prioritize repairs.`
        : '✅ No items currently in maintenance. All systems operational.';
    document.getElementById('maintenanceInsight').textContent = maintenanceInsight;
    
    // Optimization
    const availableItems = items.filter(i => i.status === 'Available').length;
    const optimizationInsight = availableItems > totalItems * 0.2
        ? `You have ${availableItems} available items (${Math.round(availableItems/totalItems*100)}%). Consider redeploying or consolidating assets.`
        : `Utilization is high with only ${availableItems} available items. Consider procurement for high-demand categories.`;
    document.getElementById('optimizationInsight').textContent = optimizationInsight;
    
    // Cost Analysis
    const brands = [...new Set(items.map(i => i.brand))];
    const costInsight = `Asset portfolio includes ${brands.length} brands. Top brand: ${getMostCommon(items, 'brand')} with ${items.filter(i => i.brand === getMostCommon(items, 'brand')).length} items.`;
    document.getElementById('costInsight').textContent = costInsight;
}

function getMostCommon(items, field) {
    const counts = {};
    items.forEach(item => {
        counts[item[field]] = (counts[item[field]] || 0) + 1;
    });
    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b, '');
}

// ============================================
// CHECKBOX SELECTION & BULK ACTIONS
// ============================================

// Toggle 3-Dot Menu
function toggleActionMenu(event, itemId) {
    event.stopPropagation();
    
    // Close all other menus
    document.querySelectorAll('.action-menu-content').forEach(menu => {
        if (menu.id !== `menu-${itemId}`) {
            menu.classList.remove('show');
        }
    });
    
    // Toggle current menu
    const menu = document.getElementById(`menu-${itemId}`);
    menu.classList.toggle('show');
}

// Close menu when clicking outside
document.addEventListener('click', function(event) {
    if (!event.target.closest('.action-menu')) {
        document.querySelectorAll('.action-menu-content').forEach(menu => {
            menu.classList.remove('show');
        });
    }
});

// Toggle Select All
function toggleSelectAll() {
    const selectAll = document.getElementById('selectAll');
    const checkboxes = document.querySelectorAll('.item-checkbox');
    
    checkboxes.forEach(checkbox => {
        checkbox.checked = selectAll.checked;
    });
    
    updateBulkActions();
}

// Update Bulk Actions Bar
function updateBulkActions() {
    const checkboxes = document.querySelectorAll('.item-checkbox:checked');
    const bulkBar = document.getElementById('bulkActionsBar');
    const selectedCount = document.getElementById('selectedCount');
    const selectAll = document.getElementById('selectAll');
    
    // Update count
    selectedCount.textContent = `${checkboxes.length} item${checkboxes.length !== 1 ? 's' : ''} selected`;
    
    // Show/hide bulk actions bar
    if (checkboxes.length > 0) {
        bulkBar.classList.remove('hidden');
    } else {
        bulkBar.classList.add('hidden');
    }
    
    // Update select all checkbox
    const allCheckboxes = document.querySelectorAll('.item-checkbox');
    selectAll.checked = checkboxes.length === allCheckboxes.length && allCheckboxes.length > 0;
    selectAll.indeterminate = checkboxes.length > 0 && checkboxes.length < allCheckboxes.length;
}

// Clear Selection
function clearSelection() {
    document.querySelectorAll('.item-checkbox').forEach(checkbox => {
        checkbox.checked = false;
    });
    document.getElementById('selectAll').checked = false;
    updateBulkActions();
}

// Bulk Delete
async function bulkDelete() {
    const checkboxes = document.querySelectorAll('.item-checkbox:checked');
    const selectedIds = Array.from(checkboxes).map(cb => parseInt(cb.dataset.id));
    
    if (selectedIds.length === 0) {
        alert('No items selected');
        return;
    }
    
    if (!confirm(`Are you sure you want to delete ${selectedIds.length} item(s)?`)) {
        return;
    }
    
    try {
        for (const id of selectedIds) {
            await deleteItem(id);
        }
        
        alert(`Successfully deleted ${selectedIds.length} item(s)!`);
        clearSelection();
        await refreshInventory();
        generateReports();
        generateAIInsights();
    } catch (error) {
        console.error('Error deleting items:', error);
        alert('Error deleting some items.');
    }
}
