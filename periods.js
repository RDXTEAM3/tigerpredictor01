// api/periods.js
let periods = {
    '30s': '20260222100052024',
    '1min': '20260222100010692'
};

export default function handler(req, res) {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method === 'GET') {
        return res.status(200).json(periods);
    }

    if (req.method === 'POST') {
        const { type, period } = req.body;
        if (type === '30s' || type === '1min') {
            periods[type] = period;
            return res.status(200).json({ success: true });
        }
        return res.status(400).json({ error: 'Invalid type' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
}