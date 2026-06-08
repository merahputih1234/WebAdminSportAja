import { NextResponse } from 'next/server';
import pool from '@/lib/db';

// FUNGSI GET: Untuk mengambil sisa saldo saat halaman dibuka
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    if (!userId) return NextResponse.json({ error: 'User ID tidak valid' }, { status: 400 });

    const [rows]: any = await pool.query('SELECT balance FROM users WHERE id = ?', [userId]);
    return NextResponse.json({ balance: rows[0]?.balance || 0 });
  } catch (error) {
    console.error("Error Get Balance:", error);
    return NextResponse.json({ error: 'Gagal mengambil saldo' }, { status: 500 });
  }
}

// FUNGSI POST: Untuk melakukan Top Up
export async function POST(request: Request) {
  try {
    const { userId, amount } = await request.json();
    
    // Tambahkan saldo lama dengan nominal top up baru
    await pool.query('UPDATE users SET balance = balance + ? WHERE id = ?', [amount, userId]);
    
    // Ambil saldo terbaru untuk dikembalikan ke Android
    const [rows]: any = await pool.query('SELECT balance FROM users WHERE id = ?', [userId]);
    
    // SABUK PENGAMAN: Cek apakah user benar-benar ada
    if (!rows || rows.length === 0) {
      return NextResponse.json({ error: 'User tidak ditemukan. Silakan login ulang!' }, { status: 404 });
    }
    
    return NextResponse.json({ message: 'Top up berhasil masuk!', newBalance: rows[0].balance }, { status: 200 });
  } catch (error) {
    console.error("Error Top Up:", error);
    return NextResponse.json({ error: 'Gagal melakukan top up' }, { status: 500 });
  }
}