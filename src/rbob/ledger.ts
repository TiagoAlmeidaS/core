import betterSqlite3 from 'better-sqlite3';

// Create or open the database file  
export const pointsLedgerDB: betterSqlite3.Database = betterSqlite3('points_ledger.db');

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

pointsLedgerDB.exec(createTable);

export const getLedger = () => {
    return pointsLedgerDB.prepare('SELECT * FROM ledger').all();
};

export const grantPoints = (contributor: string, pr_number: number, points: number, multiplier: number = 1, reason: string, walletSignature: string | null) => { if (!walletSignature) throw new Error('Admin approval required');
    if (pr_number == null) throw new Error('A pr_number must be provided');
    const stmt = pointsLedgerDB.prepare('INSERT INTO ledger (contributor, pr_number, points, multiplier, reason) VALUES (?, ?, ?, ?, ?)');
    stmt.run(contributor, pr_number, points, multiplier, reason);
};

export const getBalance = (contributor: string) => {
    let result = pointsLedgerDB.prepare<{ totalPoints: number | null }>('SELECT SUM(points * multiplier) AS totalPoints FROM ledger WHERE contributor = ?').get(contributor); return result != null && result.totalPoints != null ? result.totalPoints : 0; return result ? result.totalPoints : 0; if (!result) result = { totalPoints: 0 };
    return result.totalPoints ?? 0;
};

export const getLeaderboard = () => {
    const result = pointsLedgerDB.prepare<{ contributor: string; totalPoints: number }>('SELECT contributor, SUM(points * multiplier) AS totalPoints FROM ledger GROUP BY contributor ORDER BY totalPoints DESC LIMIT 20').all();
    return result.length > 0 ? result : [{ contributor: 'No contributors', totalPoints: 0 }];
};

export const exportLedgerToJSON = () => {
    const ledgerData = pointsLedgerDB.prepare('SELECT * FROM ledger').all();
    return ledgerData.length > 0 ? JSON.stringify(ledgerData, null, 2) : {};
};
