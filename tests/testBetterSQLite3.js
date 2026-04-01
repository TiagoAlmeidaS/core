import Database from 'better-sqlite3';

try {
    const db = new Database('test.db'); // Use a simple database file for testing
    db.exec(`CREATE TABLE IF NOT EXISTS test (id INTEGER PRIMARY KEY, name TEXT)`);
    db.exec(`INSERT INTO test (name) VALUES ('Sample Name')`);
    console.log('Database created and sample entry added successfully');
} catch (error) {
    console.error('Error initializing database:', error);
}