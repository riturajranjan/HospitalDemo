import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'

const uri = process.env.MONGO_URL
const dbName = process.env.DB_NAME || 'royal_hospital'

let cachedClient = null
async function getDb() {
  if (!cachedClient) {
    cachedClient = new MongoClient(uri)
    await cachedClient.connect()
  }
  return cachedClient.db(dbName)
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() })
}

export async function GET(request, { params }) {
  const p = await params
  const path = (p?.path || []).join('/')
  try {
    if (path === '' || path === 'health') {
      return NextResponse.json({ status: 'ok', service: 'royal-hospital-api', time: new Date().toISOString() }, { headers: corsHeaders() })
    }
    if (path === 'appointments') {
      const db = await getDb()
      const items = await db.collection('appointments').find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(200).toArray()
      return NextResponse.json({ appointments: items }, { headers: corsHeaders() })
    }
    return NextResponse.json({ error: 'Not found', path }, { status: 404, headers: corsHeaders() })
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500, headers: corsHeaders() })
  }
}

export async function POST(request, { params }) {
  const p = await params
  const path = (p?.path || []).join('/')
  try {
    const body = await request.json()
    if (path === 'appointment') {
      if (!body?.name || !body?.phone) {
        return NextResponse.json({ error: 'Name and phone are required' }, { status: 400, headers: corsHeaders() })
      }
      const db = await getDb()
      const doc = {
        id: uuidv4(),
        name: String(body.name).trim(),
        phone: String(body.phone).trim(),
        department: String(body.department || '').trim(),
        preferredDate: String(body.preferredDate || '').trim(),
        message: String(body.message || '').trim(),
        ayushman: !!body.ayushman,
        lang: body.lang || 'en',
        createdAt: new Date().toISOString(),
        status: 'new',
      }
      await db.collection('appointments').insertOne(doc)
      return NextResponse.json({ success: true, appointment: { ...doc } }, { headers: corsHeaders() })
    }
    return NextResponse.json({ error: 'Not found', path }, { status: 404, headers: corsHeaders() })
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500, headers: corsHeaders() })
  }
}
