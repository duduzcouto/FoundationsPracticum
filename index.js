require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.set('views', './views');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const HUBSPOT_API_KEY = process.env.PRIVATE_APP_ACCESS_TOKEN;
const CUSTOM_OBJECT_TYPE = process.env.CUSTOM_OBJECT_TYPE; // e.g. '2-XXXXXXX'

// ─── Homepage: GET all custom object records ────────────────────────────────
app.get('/', async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.hubapi.com/crm/v3/objects/${CUSTOM_OBJECT_TYPE}`,
      {
        headers: { Authorization: `Bearer ${HUBSPOT_API_KEY}` },
        params: { properties: 'name,publisher,price', limit: 100 },
      }
    );

    const records = response.data.results;
    res.render('homepage', {
      title: 'Custom Object Table | Integrating With HubSpot I Practicum',
      records,
    });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send('Error fetching records from HubSpot.');
  }
});

// ─── Update form: GET ────────────────────────────────────────────────────────
app.get('/update-cobj', (req, res) => {
  res.render('updates', {
    title: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
  });
});

// ─── Update form: POST — create new CRM record ──────────────────────────────
app.post('/update-cobj', async (req, res) => {
  const { name, publisher, price } = req.body;

  try {
    await axios.post(
      `https://api.hubapi.com/crm/v3/objects/${CUSTOM_OBJECT_TYPE}`,
      {
        properties: {
          name,
          publisher,
          price,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${HUBSPOT_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    res.redirect('/');
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send('Error creating record in HubSpot.');
  }
});

// ─── Start server ────────────────────────────────────────────────────────────
app.listen(3000, () => console.log('App running on http://localhost:3000'));
