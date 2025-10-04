// IT Asset Inventory API Server v2.5
// REST API with SQLite Database
// Run with: node api-server.js

const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Initialize SQLite Database
const db = new sqlite3.Database('./inventory.db', (err) => {
    if (err) {
        console.error('Error opening database:', err);
    } else {
        console.log('✅ Connected to SQLite database');
        initDatabase();
    }
});

// Create Tables
function initDatabase() {
    db.run(`
        CREATE TABLE IF NOT EXISTS inventory (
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
    `, (err) => {
        if (err) {
            console.error('Error creating table:', err);
        } else {
            console.log('✅ Database table ready');
        }
    });
}

// ============================================
// API ENDPOINTS
// ============================================

// 1. GET /api/items - Get all items
app.get('/api/items', (req, res) => {
    db.all('SELECT * FROM inventory ORDER BY id DESC', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json({ success: true, data: rows });
        }
    });
});

// 2. GET /api/items/:id - Get single item
app.get('/api/items/:id', (req, res) => {
    const { id } = req.params;
    db.get('SELECT * FROM inventory WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (!row) {
            res.status(404).json({ error: 'Item not found' });
        } else {
            res.json({ success: true, data: row });
        }
    });
});

// 3. POST /api/items - Create new item
app.post('/api/items', (req, res) => {
    const {
        name, brand, department, category, serialNumber,
        assignedTo, status, count, location, purchaseDate,
        warrantyExpiry, notes
    } = req.body;
    
    // Auto-generate serial number if not provided
    const serial = serialNumber || `SN-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    
    const sql = `
        INSERT INTO inventory (
            name, brand, department, category, serialNumber,
            assignedTo, status, count, location, purchaseDate,
            warrantyExpiry, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
        name, brand || 'Other', department, category, serial,
        assignedTo, status || 'Available', count || 1, location,
        purchaseDate, warrantyExpiry, notes
    ];
    
    db.run(sql, params, function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json({
                success: true,
                message: 'Item created successfully',
                id: this.lastID
            });
        }
    });
});

// 4. PUT /api/items/:id - Update item
app.put('/api/items/:id', (req, res) => {
    const { id } = req.params;
    const {
        name, brand, department, category, assignedTo,
        status, count, location, purchaseDate, warrantyExpiry, notes
    } = req.body;
    
    const sql = `
        UPDATE inventory SET
            name = ?, brand = ?, department = ?, category = ?,
            assignedTo = ?, status = ?, count = ?, location = ?,
            purchaseDate = ?, warrantyExpiry = ?, notes = ?
        WHERE id = ?
    `;
    
    const params = [
        name, brand, department, category, assignedTo,
        status, count || 1, location, purchaseDate, warrantyExpiry,
        notes, id
    ];
    
    db.run(sql, params, function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (this.changes === 0) {
            res.status(404).json({ error: 'Item not found' });
        } else {
            res.json({
                success: true,
                message: 'Item updated successfully'
            });
        }
    });
});

// 5. DELETE /api/items/:id - Delete item
app.delete('/api/items/:id', (req, res) => {
    const { id } = req.params;
    
    db.run('DELETE FROM inventory WHERE id = ?', [id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (this.changes === 0) {
            res.status(404).json({ error: 'Item not found' });
        } else {
            res.json({
                success: true,
                message: 'Item deleted successfully'
            });
        }
    });
});

// 6. GET /api/stats - Get statistics
app.get('/api/stats', (req, res) => {
    const stats = {};
    
    // Total items
    db.get('SELECT COUNT(*) as total FROM inventory', [], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        stats.total = row.total;
        
        // By brand
        db.all('SELECT brand, COUNT(*) as count FROM inventory GROUP BY brand', [], (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            stats.byBrand = rows;
            
            // By status
            db.all('SELECT status, COUNT(*) as count FROM inventory GROUP BY status', [], (err, rows) => {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                stats.byStatus = rows;
                
                // By category
                db.all('SELECT category, COUNT(*) as count FROM inventory GROUP BY category', [], (err, rows) => {
                    if (err) {
                        res.status(500).json({ error: err.message });
                        return;
                    }
                    stats.byCategory = rows;
                    
                    res.json({ success: true, data: stats });
                });
            });
        });
    });
});

// 7. GET /api/search - Search items
app.get('/api/search', (req, res) => {
    const { q } = req.query;
    
    if (!q) {
        res.status(400).json({ error: 'Search query required' });
        return;
    }
    
    const sql = `
        SELECT * FROM inventory 
        WHERE name LIKE ? OR serialNumber LIKE ? OR category LIKE ? OR brand LIKE ?
        ORDER BY id DESC
    `;
    
    const searchTerm = `%${q}%`;
    
    db.all(sql, [searchTerm, searchTerm, searchTerm, searchTerm], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json({ success: true, data: rows });
        }
    });
});

// 8. GET /api/filter - Filter items
app.get('/api/filter', (req, res) => {
    const { category, status, brand, department } = req.query;
    
    let sql = 'SELECT * FROM inventory WHERE 1=1';
    const params = [];
    
    if (category) {
        sql += ' AND category = ?';
        params.push(category);
    }
    if (status) {
        sql += ' AND status = ?';
        params.push(status);
    }
    if (brand) {
        sql += ' AND brand = ?';
        params.push(brand);
    }
    if (department) {
        sql += ' AND department = ?';
        params.push(department);
    }
    
    sql += ' ORDER BY id DESC';
    
    db.all(sql, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json({ success: true, data: rows });
        }
    });
});

// 9. POST /api/bulk - Bulk insert
app.post('/api/bulk', (req, res) => {
    const items = req.body.items;
    
    if (!Array.isArray(items) || items.length === 0) {
        res.status(400).json({ error: 'Items array required' });
        return;
    }
    
    const sql = `
        INSERT INTO inventory (
            name, brand, department, category, serialNumber,
            assignedTo, status, count, location, purchaseDate,
            warrantyExpiry, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const stmt = db.prepare(sql);
    let successCount = 0;
    let errorCount = 0;
    
    items.forEach(item => {
        const serial = item.serialNumber || `SN-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
        
        stmt.run([
            item.name,
            item.brand || 'Other',
            item.department,
            item.category,
            serial,
            item.assignedTo,
            item.status || 'Available',
            item.count || 1,
            item.location,
            item.purchaseDate,
            item.warrantyExpiry,
            item.notes
        ], (err) => {
            if (err) {
                errorCount++;
            } else {
                successCount++;
            }
        });
    });
    
    stmt.finalize((err) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json({
                success: true,
                message: `Imported ${successCount} items, ${errorCount} errors`
            });
        }
    });
});

// 10. GET /api/brands - Get all brands
app.get('/api/brands', (req, res) => {
    db.all('SELECT DISTINCT brand FROM inventory ORDER BY brand', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json({ success: true, data: rows.map(r => r.brand) });
        }
    });
});

// 11. GET /api/categories - Get all categories
app.get('/api/categories', (req, res) => {
    db.all('SELECT DISTINCT category FROM inventory ORDER BY category', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json({ success: true, data: rows.map(r => r.category) });
        }
    });
});

// 12. GET /api/departments - Get all departments
app.get('/api/departments', (req, res) => {
    db.all('SELECT DISTINCT department FROM inventory ORDER BY department', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json({ success: true, data: rows.map(r => r.department) });
        }
    });
});

// 13. GET /api/export/csv - Export to CSV
app.get('/api/export/csv', (req, res) => {
    db.all('SELECT * FROM inventory ORDER BY id', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        
        const headers = [
            'ID', 'Asset Type', 'Location', 'Description', 'Model',
            'Status', 'Count', 'Serial Number', 'Assigned To',
            'Physical Location', 'Purchase Date', 'Warranty Expiry', 'Notes'
        ];
        
        const csv = [
            headers.join(','),
            ...rows.map(row => [
                row.id,
                row.category || '',
                row.department || '',
                row.name || '',
                row.brand || '',
                row.status || '',
                row.count || 1,
                row.serialNumber || '',
                row.assignedTo || '',
                row.location || '',
                row.purchaseDate || '',
                row.warrantyExpiry || '',
                row.notes || ''
            ].map(val => `"${val}"`).join(','))
        ].join('\n');
        
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename=inventory.csv');
        res.send(csv);
    });
});

// 14. DELETE /api/clear - Clear all data (use with caution)
app.delete('/api/clear', (req, res) => {
    db.run('DELETE FROM inventory', [], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json({
                success: true,
                message: `Deleted ${this.changes} items`
            });
        }
    });
});

// 15. GET /api/health - Health check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'API is running',
        timestamp: new Date().toISOString()
    });
});

// 16. GET / - API Documentation
app.get('/', (req, res) => {
    res.json({
        name: 'IT Asset Inventory API',
        version: '2.5',
        endpoints: {
            'GET /api/items': 'Get all items',
            'GET /api/items/:id': 'Get single item',
            'POST /api/items': 'Create new item',
            'PUT /api/items/:id': 'Update item',
            'DELETE /api/items/:id': 'Delete item',
            'GET /api/stats': 'Get statistics',
            'GET /api/search?q=term': 'Search items',
            'GET /api/filter?category=&status=': 'Filter items',
            'POST /api/bulk': 'Bulk insert items',
            'GET /api/brands': 'Get all brands',
            'GET /api/categories': 'Get all categories',
            'GET /api/departments': 'Get all departments',
            'GET /api/export/csv': 'Export to CSV',
            'DELETE /api/clear': 'Clear all data',
            'GET /api/health': 'Health check'
        }
    });
});

// Start Server
app.listen(PORT, () => {
    console.log('=================================');
    console.log('🚀 IT Asset Inventory API Server');
    console.log('=================================');
    console.log(`📡 Server running on: http://localhost:${PORT}`);
    console.log(`📚 API Docs: http://localhost:${PORT}/`);
    console.log(`💾 Database: ./inventory.db`);
    console.log('=================================');
    console.log('✅ Ready to accept requests');
    console.log('');
});

// Graceful Shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down server...');
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err);
        } else {
            console.log('✅ Database closed');
        }
        process.exit(0);
    });
});
