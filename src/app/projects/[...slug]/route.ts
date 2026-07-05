import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Get the full pathname, e.g., /projects/foodie/ or /projects/foodie/assets/style.css
  const pathname = request.nextUrl.pathname;
  
  // Construct the absolute backend URL
  const backendUrl = `https://public.api.bljservices.com/storage${pathname}`;
  
  try {
    // Fetch from the backend
    // fetch() will automatically follow any 301/302 redirects from Nginx
    // which completely hides the redirect from the user's browser!
    const response = await fetch(backendUrl);
    
    // Copy headers to maintain content types (HTML, CSS, JS, Images)
    const headers = new Headers(response.headers);
    
    // Remove headers that might conflict with Next.js response streaming
    headers.delete('content-encoding');
    headers.delete('transfer-encoding');
    
    return new NextResponse(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  } catch (error) {
    console.error('Proxy error:', error);
    return new NextResponse('Error fetching project files', { status: 500 });
  }
}
