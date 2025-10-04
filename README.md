# 🎯 IT Asset Inventory Management System v2.5

Complete, production-ready asset inventory system with frontend and backend.

---

## 📦 Package Contents

### Frontend Files (Browser-based)
1. **index.html** (466 lines) - Main application interface
2. **app.js** (661 lines) - Client-side JavaScript with IndexedDB
3. **styles.css** (11KB) - Professional styling (sharp corners, red theme)
4. **sample_inventory.csv** (40 items) - Sample data template

### Backend Files (Optional API Server)
5. **api-server.js** (483 lines) - REST API with SQLite database
6. **package.json** - Node.js dependencies

---

## ✨ Key Features

### ✅ All Fixes Applied
- **NO Serial Number** in Add/Edit forms (auto-generated)
- **Editable Count** field in forms and table
- **Brand Cards** update immediately when adding items
- **Location Filter** (replaced "Department" label)
- **CSV Template** matches new 6-column format
- **Clean Code** - no errors or broken references

### 🎨 Design
- Sharp corner design (border-radius: 0)
- Red (#DC143C) and white color scheme
- Fully responsive layout
- Professional look and feel

### 📊 Functionality
- 7 Brand statistics cards (Lenovo, Apple, Jabra, Logitech, Aruba, Poly, Other)
- Advanced filtering (Asset Type, Location, Status)
- Real-time search
- Add/Edit/Delete operations
- Bulk CSV/Excel import
- Export to CSV, Excel, JSON
- Charts and analytics
- AI-powered insights

---

## 🚀 Quick Start (Frontend Only)

### 1. Open the Application
```bash
# Simply open index.html in your browser
open index.html
# or double-click the file
```

### 2. Import Sample Data
1. Click "**Bulk Upload**"
2. Select `sample_inventory.csv`
3. Preview the data
4. Click "**Confirm Import**"
5. Watch brand cards update! ✅

### 3. Start Managing
- Add items (NO serial number needed!)
- Edit items (Change count, status, etc.)
- Filter and search
- Export your data

---

## 🔧 API Server Setup (Optional)

If you want to use the REST API and SQLite database:

### 1. Install Dependencies
```bash
npm install
```

This installs:
- express (web server)
- sqlite3 (database)
- cors (cross-origin support)
- body-parser (JSON parsing)

### 2. Start Server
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

### 3. Test API
```bash
# Get all items
curl http://localhost:3000/api/items

# Add new item
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "name": "ThinkPad X1",
    "brand": "Lenovo",
    "category": "Laptop",
    "status": "Available",
    "count": 1
  }'

# Get statistics
curl http://localhost:3000/api/stats
```

---

## 📋 CSV Format

### Required Columns (6)
```csv
Asset Type,Location,Description,Model,Status,Count
```

### Example
```csv
Asset Type,Location,Description,Model,Status,Count
Laptop,Local IT,ThinkPad X1 Carbon Gen 11,Lenovo,Deployed,1
Desktop,Finance OTC,OptiPlex 7090,Dell,In Use,1
IT Peripherals,Customer Excellence,Wireless Mouse,Logitech,Available,5
```

### Column Definitions
- **Asset Type**: Laptop, Desktop, Monitor, Printer, etc.
- **Location**: Department/Location name
- **Description**: Product name/description
- **Model**: Brand (Lenovo, Apple, Jabra, etc.)
- **Status**: Available, Deployed, In Use, etc.
- **Count**: Quantity (number)

---

## 🎯 Valid Values

### Asset Types (8 options)
- Laptop
- Desktop
- Monitor
- Printer
- Mobile Phone
- Network Equipment
- Satellite Phone
- IT Peripherals

### Locations (16 options)
- Controlling
- dX
- GA and Tax
- HRDirect
- Intercompany
- Local HR
- Marketing and Sales
- Master Data & I2L
- Finance OTC
- PMO SHE & Comms
- STP
- Supply Chain
- Local IT
- Customer Excellence
- HPI
- HPATI

### Models/Brands (7 options)
- Lenovo
- Apple
- Jabra
- Logitech
- Aruba
- Poly
- Other

### Status (7 options)
- Available
- Deployed
- In Use
- Inventory
- Maintenance
- Out of Stock
- Retired

---

## 🔌 API Endpoints

### Items
- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create new item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

### Statistics
- `GET /api/stats` - Get brand/status/category statistics

### Search & Filter
- `GET /api/search?q=term` - Search items
- `GET /api/filter?category=&status=` - Filter items

### Bulk Operations
- `POST /api/bulk` - Bulk insert items

### Data Management
- `GET /api/brands` - Get all brands
- `GET /api/categories` - Get all categories
- `GET /api/departments` - Get all locations
- `GET /api/export/csv` - Export to CSV
- `DELETE /api/clear` - Clear all data

### Utility
- `GET /api/health` - Health check
- `GET /` - API documentation

---

## 📊 Database Schema

### inventory Table
```sql
CREATE TABLE inventory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    brand TEXT DEFAULT 'Other',
    department TEXT,
    category TEXT,
    serialNumber TEXT UNIQUE,
    assignedTo TEXT,
    status TEXT DEFAULT 'Available',
    count INTEGER DEFAULT 1,
    location TEXT,
    purchaseDate TEXT,
    warrantyExpiry TEXT,
    notes TEXT,
    dateAdded DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

---

## 🔐 Auto-Generated Serial Numbers

Format: `SN-[timestamp]-[random]`

Examples:
- SN-1704123456789-5432
- SN-1704123457890-7891
- SN-1704123458901-2345

Benefits:
- Always unique
- Time-based tracking
- No manual input needed

---

## 📁 File Structure

```
inventory-system/
├── index.html              # Main application
├── app.js                  # Frontend logic
├── styles.css              # Styling
├── sample_inventory.csv    # Sample data
├── package.json            # Dependencies
├── api-server.js           # Backend API (optional)
├── inventory.db            # SQLite database (auto-created)
└── README.md               # This file
```

---

## 🎨 Customization

### Change Colors
Edit `styles.css`:
```css
:root {
    --primary-red: #DC143C;  /* Change main color */
    --white: #FFFFFF;
    --light-gray: #F5F5F5;
}
```

### Add More Brands
Edit `index.html` and `app.js`:
```html
<option value="NewBrand">New Brand</option>
```

### Modify Form Fields
Edit form sections in `index.html`

---

## 🐛 Troubleshooting

### Issue: Brand cards not updating
**Solution**: Clear browser cache and reload

### Issue: CSV import fails
**Solution**: Check CSV format matches template

### Issue: API server won't start
**Solution**: Run `npm install` first

### Issue: Database locked
**Solution**: Close other connections to inventory.db

---

## 📝 Usage Tips

### Best Practices
1. Import sample CSV to test first
2. Export data regularly as backup
3. Use filters for large inventories
4. Review AI insights weekly
5. Keep count fields updated

### Performance
- Frontend handles 1000+ items smoothly
- Use API for 10,000+ items
- Export large datasets to Excel

---

## 🔄 Updates in v2.5

✅ Removed serial number from forms  
✅ Added count field (editable)  
✅ Fixed brand cards update  
✅ Changed "Department" to "Location"  
✅ Updated CSV template (6 columns)  
✅ Auto-generate serial numbers  
✅ Clean, error-free code  

---

## 📞 Support

### Common Questions

**Q: Do I need the API server?**  
A: No, frontend works standalone with IndexedDB

**Q: Can I use my own CSV?**  
A: Yes, match the 6-column format

**Q: How do I backup data?**  
A: Export to CSV/Excel regularly

**Q: Can I add custom fields?**  
A: Yes, edit HTML and database schema

---

## ⭐ Features Highlight

### Frontend (IndexedDB)
✅ Works offline  
✅ No server needed  
✅ Fast performance  
✅ Browser-based storage  

### Backend (SQLite + API)
✅ Centralized database  
✅ Multi-user support  
✅ RESTful API  
✅ Easy integration  

---

## 🎉 Ready to Use!

1. **Frontend Only**: Open `index.html`
2. **With API**: Run `npm install && node api-server.js`
3. **Import Data**: Use `sample_inventory.csv`
4. **Start Managing**: Add, edit, filter, export!

---

**Version:** 2.5  
**Release Date:** October 2025  
**Status:** ✅ Production Ready

Enjoy your asset inventory management system! 🚀
