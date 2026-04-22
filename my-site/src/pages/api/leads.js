import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'leads.json');

async function ensureFile() {
    try {
        await fs.mkdir(DATA_DIR, { recursive: true });
        await fs.access(DATA_FILE);
    } catch {
        console.log('[leads] create file:', DATA_FILE);
        await fs.writeFile(DATA_FILE, JSON.stringify([], null, 2), 'utf8');
    }
}

async function readLeads() {
    await ensureFile();
    const content = await fs.readFile(DATA_FILE, 'utf8');
    try {
        return JSON.parse(content || '[]');
    } catch (e) {
        console.error('[leads] JSON parse error:', e);
        return [];
    }
}

async function writeLeads(leads) {
    console.log('[leads] writing file path:', DATA_FILE);
    console.log('[leads] current cwd:', process.cwd());
    console.log('[leads] payload count:', leads.length);
    await fs.writeFile(DATA_FILE, JSON.stringify(leads, null, 2), 'utf8');
}

export default async function handler(req, res) {
    try {
        console.log('[leads] method:', req.method);
        console.log('[leads] cwd:', process.cwd());
        console.log('[leads] file path:', DATA_FILE);

        if (req.method === 'POST') {
            console.log('[leads] body:', req.body);

            const body = req.body;
            if (!body || typeof body !== 'object') {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid JSON body'
                });
            }

            const leads = await readLeads();

            const record = {
                id: Date.now().toString(),
                ...body
            };

            leads.push(record);
            await writeLeads(leads);

            return res.status(200).json({
                success: true,
                message: 'Lead saved successfully',
                data: record,
                debug: {
                    cwd: process.cwd(),
                    file: DATA_FILE
                }
            });
        }

        if (req.method === 'GET') {
            const leads = await readLeads();
            return res.status(200).json({
                success: true,
                count: leads.length,
                data: leads,
                debug: {
                    cwd: process.cwd(),
                    file: DATA_FILE
                }
            });
        }

        res.setHeader('Allow', ['GET', 'POST']);
        return res.status(405).json({
            success: false,
            message: `Method ${req.method} Not Allowed`
        });
    } catch (error) {
        console.error('/api/leads error:', error);
        return res.status(500).json({
            success: false,
            message: error?.message || 'Internal Server Error'
        });
    }
}
