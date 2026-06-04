import mysql from 'mysql2/promise';

const globalForMysql = globalThis as unknown as {
  mysqlPool?: mysql.Pool;
};

export function getPool() {
  if (!globalForMysql.mysqlPool) {
    globalForMysql.mysqlPool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      port: Number(process.env.MYSQL_PORT || 3306),
      database: process.env.MYSQL_DATABASE,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      waitForConnections: true,
      connectionLimit: 10,
      namedPlaceholders: true
    });
  }

  return globalForMysql.mysqlPool;
}

export async function query<T>(sql: string, params?: Record<string, unknown> | unknown[]) {
  const [rows] = await (getPool().execute as (sql: string, values?: unknown) => Promise<[unknown, unknown]>)(sql, params);
  return rows as T;
}
