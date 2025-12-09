// api/check-zip.js
export default function handler(req, res) {
  // 1. Allow CORS (So your frontend can talk to your backend)
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // Handle "OPTIONS" request (Pre-flight check)
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // 2. Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // 3. Get the zip from the request body
  const { zip } = req.body;

  // 4. The "Database" of valid zips
  const validZips = ['46123', '46234', '47906', '47907', '90210', '10001'];

  // 5. Simulate processing delay
  setTimeout(() => {
    if (validZips.includes(zip)) {
      return res.status(200).json({ 
        available: true, 
        message: 'Technician Available',
        city: 'Avon, IN' // You can add extra data here
      });
    } else {
      return res.status(200).json({ 
        available: false, 
        message: 'Outside Service Area' 
      });
    }
  }, 1000);
}