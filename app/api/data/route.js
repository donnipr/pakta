import { google } from "googleapis";

/**
 * Menginisialisasi Google Sheets API menggunakan Service Account.
 * Kredensial dibaca dari environment variables – TIDAK pernah bocor ke client.
 */
async function getSheetsClient() {
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;

  if (!privateKey || !clientEmail) {
    throw new Error(
      "Kredensial Google (GOOGLE_PRIVATE_KEY / GOOGLE_CLIENT_EMAIL) belum dikonfigurasi di .env.local"
    );
  }

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: clientEmail,
      private_key: privateKey,
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  return google.sheets({ version: "v4", auth });
}

/**
 * GET /api/data
 * Mengambil data dari Google Sheets dan mengembalikannya sebagai JSON.
 * Baris pertama spreadsheet dianggap sebagai header kolom.
 */
export async function GET() {
  try {
    const sheetId = process.env.GOOGLE_SHEET_ID;
    const sheetName = process.env.GOOGLE_SHEET_NAME || "Sheet1";

    if (!sheetId) {
      throw new Error("GOOGLE_SHEET_ID belum dikonfigurasi di .env.local");
    }

    const sheets = await getSheetsClient();

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: `'${sheetName}'`,
    });

    const rows = response.data.values ?? [];

    if (rows.length === 0) {
      return Response.json({ headers: [], rows: [], total: 0 });
    }

    // Baris pertama = header
    const [headerRow, ...dataRows] = rows;

    // Ubah setiap baris menjadi objek { header: value }
    const data = dataRows.map((row) => {
      const obj = {};
      headerRow.forEach((key, i) => {
        obj[key] = row[i] ?? "";
      });
      return obj;
    });

    return Response.json({
      headers: headerRow,
      rows: data,
      total: data.length,
      fetchedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[API /api/data] Error:", error);

    return Response.json(
      {
        error: "Gagal mengambil data dari Google Sheets",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
