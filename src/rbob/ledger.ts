import Database from 'better-sqlite3';

// Create or open the database file  
const db = new Database('points_ledger.db');

// Create the SQLite table if it doesn't exist
const createTable = `
CREATE TABLE IF NOT EXISTS ledger (
    contributor TEXT NOT NULL,
    pr_number INTEGER NOT NULL,
    points INTEGER NOT NULL,
    multiplier INTEGER NOT NULL,
    reason TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);
`;
db.exec(createTable);

export const getLedger = () => {
    return db.prepare('SELECT * FROM ledger').all();
};

export const grantPoints = (contributor, pr_number, points, multiplier, reason) => {
    const stmt = db.prepare('INSERT INTO ledger (contributor, pr_number, points, multiplier, reason) VALUES (?, ?, ?, ?, ?)');
    stmt.run(contributor, pr_number, points, multiplier, reason);
};

export const getBalance = (contributor) => {
    return db.prepare('SELECT SUM(points * multiplier) AS totalPoints FROM ledger WHERE contributor = ?').get(contributor);
};

export const getLeaderboard = () => {
    return db.prepare('SELECT contributor, SUM(points * multiplier) AS totalPoints FROM ledger GROUP BY contributor ORDER BY totalPoints DESC LIMIT 20').all();
};

export const exportLedgerToJSON = () => {
    const ledgerData = db.prepare('SELECT * FROM ledger').all();
    return JSON.stringify(ledgerData, null, 2);
};