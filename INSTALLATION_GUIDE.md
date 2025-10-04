# 🚀 IT Asset Inventory System - Installation Guide

## 📦 Complete Package Contents

This ZIP file contains everything you need to run the IT Asset Inventory System.

---

## 📁 FILE STRUCTURE

```
IT_Asset_Inventory_Complete/
├── Frontend Files (Browser-based)
│   ├── index.html              # Main application interface
│   ├── app.js                  # Client-side JavaScript (with IndexedDB)
│   └── styles.css              # Styling (thin borders, red theme)
│
├── Sample Data
│   └── sample_inventory.csv    # 40 sample items to import
│
├── Backend Files (Optional API)
│   ├── api-server.js           # REST API server (Node.js + SQLite)
│   └── package.json            # Node.js dependencies
│
└── Documentation
    └── INSTALLATION_GUIDE.md   # This file
```

---

## 🎯 TWO INSTALLATION OPTIONS

### **Option 1: Frontend Only (Easiest - No Installation)**
✅ No server needed  
✅ No installation required  
✅ Works offline  
✅ Uses browser storage (IndexedDB)  

### **Option 2: Full Stack (Frontend + Backend API)**
✅ Centralized database (SQLite)  
✅ Multi-user support  
✅ REST API access  
✅ Requires Node.js  

---

## 🚀 QUICK START - FRONTEND ONLY

### **Step 1: Extract Files**
```
1. Extract the ZIP file to a folder
2. You'll see: index.html, app.js, styles.css
```

### **Step 2: Open Application**
```
1. Double-click index.html
   OR
2. Right-click → Open with → Browser
```

### **Step 3: Import Sample Data**
```
1. Click "Bulk Upload" button
2. Select sample_inventory.csv
3. Preview will show 40 items
4. Click "Confirm Import"
5. Done! ✨
```

**That's it! No installation needed!**

---

## 💻 FULL STACK INSTALLATION (With API)

### **Prerequisites:**
- Node.js (v14 or higher)
- npm (comes with Node.js)

### **Step 1: Install Node.js**
If you don't have Node.js:
- Download from: https://nodejs.org/
- Install the LTS version
- Verify: `node --version`

### **Step 2: Install Dependencies**
```bash
# Navigate to extracted folder
cd IT_Asset_Inventory_Complete

# Install packages
npm install
```

This installs:
- express (web server)
- sqlite3 (database)
- cors (API access)
- body-parser (JSON handling)

### **Step 3: Start API Server**
```bash
node api-server.js
```

Output:
```
=================================
🚀 IT Asset Inventory API Server
=================================
📡 Server running on: http://localhost:3000
📚 API Docs: http://localhost:3000/
💾 Database: ./inventory.db
=================================
✅ Ready to accept requests
```

### **Step 4: Access Application**
```
Open browser to: http://localhost:3000
```

---

## 📊 FEATURES INCLUDED

### **Table Features:**
✅ 8 columns (no ID column)  
✅ Checkbox selection (select multiple)  
✅ 3-dot action menu (⋮)  
✅ Edit functionality (working!)  
✅ Delete functionality  
✅ Bulk delete (delete multiple at once)  
✅ Sort and filter  
✅ Search across all fields  

### **Brand Cards:**
✅ 7 brand statistics cards  
✅ Auto-update after import  
✅ Real-time counts  
- Lenovo, Apple, Jabra, Logitech, Aruba, Poly, Other

### **Filters (5 total):**
✅ Search text box  
✅ Asset Type dropdown  
✅ Department dropdown  
✅ Location dropdown (physical)  
✅ Status dropdown  

### **Data Management:**
✅ Add new items  
✅ Edit existing items  
✅ Delete items  
✅ Bulk CSV/Excel import  
✅ Export to CSV  
✅ Export to Excel  
✅ Export to JSON  

### **Analytics:**
✅ Charts (by type, status, location)  
✅ Reports dashboard  
✅ AI-powered insights  

### **Design:**
✅ Thin 1px borders  
✅ Sharp corners (no rounded)  
✅ Red theme (#DC143C)  
✅ Professional layout  
✅ Fully responsive  

---

## 🗂️ DATABASE OPTIONS

### **Frontend (IndexedDB):**
- Location: Browser storage
- File: None (stored in browser)
- Capacity: Up to ~50MB (browser dependent)
- Multi-user: No (per browser)
- Backup: Export to CSV/Excel

### **Backend (SQLite):**
- Location: ./inventory.db
- File: Created automatically
- Capacity: Unlimited (disk space)
- Multi-user: Yes (via API)
- Backup: Copy inventory.db file

---

## 📋 CSV FORMAT

### **Required Columns (7):**
```csv
Asset Type,Department,Description,Model,Status,Count,Location
```

### **Example Row:**
```csv
Laptop,Local IT,ThinkPad X1 Carbon,Lenovo,Deployed,1,22nd Floor
```

### **Column Details:**
| Column | Type | Example | Required |
|--------|------|---------|----------|
| Asset Type | Text | Laptop, Desktop, Monitor | Yes |
| Department | Text | Local IT, Finance OTC | Yes |
| Description | Text | ThinkPad X1 Carbon Gen 11 | Yes |
| Model | Text | Lenovo, Apple, Jabra | Yes |
| Status | Text | Available, Deployed, In Use | Yes |
| Count | Number | 1, 5, 10 | Yes |
| Location | Text | 22nd Floor, Makati | Yes |

---

## 🎯 VALID VALUES

### **Asset Types (8 options):**
- Laptop
- Desktop
- Monitor
- Printer
- Mobile Phone
- Network Equipment
- Satellite Phone
- IT Peripherals

### **Departments (16 options):**
- Controlling, dX, GA and Tax, HRDirect, Intercompany
- Local HR, Marketing and Sales, Master Data & I2L
- Finance OTC, PMO SHE & Comms, STP, Supply Chain
- Local IT, Customer Excellence, HPI, HPATI

### **Models/Brands (7 options):**
- Lenovo, Apple, Jabra, Logitech, Aruba, Poly, Other

### **Physical Locations (8 options):**
- Tec-Stop
- 22nd Floor, 23rd Floor, 24th Floor, 25th Floor
- Makati, Cabuyao, Canlubang

### **Status (7 options):**
- Available
- Deployed
- In Use
- Inventory
- Maintenance
- Out of Stock
- Retired

---

## 🔌 API ENDPOINTS (Backend Only)

### **Items Management:**
- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create new item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

### **Statistics:**
- `GET /api/stats` - Get statistics

### **Search & Filter:**
- `GET /api/search?q=term` - Search items
- `GET /api/filter?category=&status=` - Filter items

### **Bulk Operations:**
- `POST /api/bulk` - Bulk insert items

### **Data Export:**
- `GET /api/export/csv` - Export to CSV

### **Lists:**
- `GET /api/brands` - Get all brands
- `GET /api/categories` - Get all categories
- `GET /api/departments` - Get all departments

### **Utility:**
- `GET /api/health` - Health check
- `GET /` - API documentation

---

## 🐛 TROUBLESHOOTING

### **Issue: Brand cards showing 0**
**Solution:**
```javascript
// Open browser console (F12), run:
indexedDB.deleteDatabase('AssetInventoryDB');
// Then refresh page and re-import CSV
```

### **Issue: Edit button not working**
**Solution:**
```
1. Clear browser cache (Ctrl+Shift+Delete)
2. Refresh page (Ctrl+F5)
3. Try again
```

### **Issue: API won't start**
**Solution:**
```bash
# Check if port 3000 is in use
# Windows:
netstat -ano | findstr :3000

# Mac/Linux:
lsof -i :3000

# Kill the process or change port in api-server.js
```

### **Issue: CSV import fails**
**Solution:**
```
1. Check CSV format matches template
2. Ensure 7 columns present
3. Check for special characters
4. Save as UTF-8 encoding
```

### **Issue: Database locked (Backend)**
**Solution:**
```bash
# Close all connections to database
# Delete inventory.db file
rm inventory.db
# Restart server
node api-server.js
```

---

## 💾 BACKUP & RESTORE

### **Frontend (IndexedDB):**
**Backup:**
```
1. Click "Reports"
2. Click "Export to CSV" or "Export to Excel"
3. Save file
```

**Restore:**
```
1. Click "Bulk Upload"
2. Select saved CSV/Excel file
3. Click "Confirm Import"
```

### **Backend (SQLite):**
**Backup:**
```bash
# Copy database file
cp inventory.db inventory_backup_2025-10-02.db
```

**Restore:**
```bash
# Replace current database
cp inventory_backup_2025-10-02.db inventory.db
# Restart server
node api-server.js
```

---

## 🔒 SECURITY NOTES

### **Frontend Only:**
- Data stored in browser only
- No network access required
- Can work offline
- Clear browser data = lose all data
- **Recommended:** Export data regularly

### **Backend API:**
- No authentication included
- **For internal networks only**
- Add authentication before internet exposure
- Use HTTPS in production
- Regular database backups recommended

---

## 📈 PERFORMANCE

### **Frontend (IndexedDB):**
- ✅ Fast for up to 1,000 items
- ⚠️ May slow down with 5,000+ items
- 💡 Use API for large inventories

### **Backend (SQLite + API):**
- ✅ Fast for up to 100,000 items
- ✅ Suitable for production use
- ✅ Concurrent access supported

---

## 🎨 CUSTOMIZATION

### **Change Colors:**
Edit `styles.css`:
```css
:root {
    --primary-red: #DC143C;  /* Change to your color */
    --white: #FFFFFF;
    --light-gray: #F5F5F5;
}
```

### **Add More Brands:**
Edit `index.html` and `app.js`:
```html
<!-- Add in HTML -->
<div class="stat-card">
    <div class="stat-number" id="dellItems">0</div>
    <div class="stat-label">Dell</div>
</div>
```

```javascript
// Add in app.js updateStats()
document.getElementById('dellItems').textContent = 
    items.filter(item => item.brand === 'Dell').length;
```

### **Modify CSV Template:**
Edit `downloadTemplate()` function in `app.js`

---

## 📞 SUPPORT

### **Check Console for Errors:**
```
Press F12 → Console tab
Look for red error messages
```

### **Enable Debug Logging:**
Already included! Check console for:
- "Starting bulk import..."
- "Adding item: ..."
- "updateStats: Brand counts: {...}"

### **Common Console Commands:**
```javascript
// Clear database
indexedDB.deleteDatabase('AssetInventoryDB');

// Check current items
getAllItems().then(items => console.log(items));

// Force update stats
refreshInventory();
```

---

## ✅ VERIFICATION CHECKLIST

After installation, verify:

- [ ] index.html opens in browser
- [ ] 7 brand cards visible at top
- [ ] Import sample_inventory.csv works
- [ ] 40 items appear in table
- [ ] Brand cards show: 7,6,6,6,6,5,5
- [ ] Filters work (5 filters)
- [ ] Search works
- [ ] Checkbox selection works
- [ ] 3-dot menu opens
- [ ] Edit button works
- [ ] Delete works
- [ ] Bulk delete works
- [ ] Export to CSV works

---

## 🎉 YOU'RE READY!

### **Frontend Only:**
```
✅ Open index.html
✅ Import sample_inventory.csv
✅ Start managing assets!
```

### **With Backend:**
```
✅ Run: npm install
✅ Run: node api-server.js
✅ Open: http://localhost:3000
✅ Start managing assets!
```

---

## 📝 VERSION INFO

- **Version:** 2.5 (Final)
- **Release Date:** October 2025
- **Package:** Complete with all features
- **Status:** Production Ready

---

**Enjoy your IT Asset Inventory Management System!** 🚀

For questions, check browser console (F12) for debug messages.

