import { NextRequest, NextResponse } from 'next/server'
import { readFileSync } from 'fs'
import path from 'path'
import { stat } from 'fs/promises'

async function handleRequest(request: NextRequest) {
  // Get token from Authorization header, query param, or cookie
  const authHeader = request.headers.get('authorization')
  const tokenFromQuery = request.nextUrl.searchParams.get('token')
  const token = authHeader?.replace('Bearer ', '') || tokenFromQuery || request.cookies.get('pilotshala_auth_token')?.value

  // Security check - verify token exists
  // Note: In production, verify the token with your backend auth service
  if (!token || token === 'null' || token === 'undefined') {
    return new NextResponse(
      JSON.stringify({ error: 'Unauthorized - Authentication required' }),
      { 
        status: 401,
        headers: {
          'Content-Type': 'application/json',
        }
      }
    )
  }

  const pdfPath = path.join(
    process.cwd(),
    'public',
    'Regulation Notes.pdf'
  )

  try {
    const fileStats = await stat(pdfPath)
    const pdfBuffer = readFileSync(pdfPath)

    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Length': fileStats.size.toString(),
        'Content-Disposition': 'inline; filename="Regulation Notes.pdf"',
        'Cache-Control': 'private, no-cache, no-store, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'SAMEORIGIN',
        'Accept-Ranges': 'bytes',
      },
    })
  } catch (error) {
    console.error('Failed to load Regulation Notes PDF:', error)
    return new NextResponse(
      JSON.stringify({ error: 'File not found' }),
      { 
        status: 404,
        headers: {
          'Content-Type': 'application/json',
        }
      }
    )
  }
}

export async function GET(request: NextRequest) {
  return handleRequest(request)
}

export async function HEAD(request: NextRequest) {
  const response = await handleRequest(request)
  // Return headers only for HEAD requests
  return new NextResponse(null, {
    status: response.status,
    headers: response.headers,
  })
}

