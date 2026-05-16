import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { createClient } from '@supabase/supabase-js'

dotenv.config()

const app = express()
const port = process.env.PORT || 5000

const supabaseUrl = 'https://scdftbelnohhqekhqqdc.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjZGV0YmVsbm9oaHFla3hxZGNjIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcxMjc0MDIwNiwiZXhwIjoyMDI4MzE3ODA2fQ.kA6rW-kvH2s1p6eYIYQ7mJ4t3qZ4K7lAo3I0iJ8uYjo'

const supabase = createClient(supabaseUrl, supabaseKey)

app.use(helmet())
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => res.json({ status: 'OK', supabase: supabaseUrl }))

// Products API
app.get('/api/products', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
    if (error) return res.status(500).json({ error: error.message })
    res.json(data || [])
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()
    if (error && error.code !== 'PGRST116') return res.status(500).json({ error: error.message })
    res.json(data || null)
  } catch (err) {
    res.status(500).json({ error: 'Server error' })
  }
})

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`)
})
